#!/usr/bin/env node

/**
 * Actualiza los contadores de commits privados del README del perfil.
 *
 * Variables de entorno:
 *   STATS_TOKEN          PAT con lectura de los repositorios privados.
 *   PRIVATE_STATS_REPOS  Una línea por repo: owner/repo|clave|categoría
 *                        Ej.: area-sistemas-deochryso/Gestor|frontend|Angular frontend
 *
 * Solo modifica el README cuando cambian los conteos, para no crear un commit diario
 * cuando no hay actividad. La fecha se actualiza junto con el último cambio real.
 * Si el token pierde acceso a los repositorios privados, conserva las últimas cifras
 * y termina sin error para no generar avisos rojos tras una salida de la organización.
 */

import fs from 'node:fs';

class AccessLostError extends Error {}

const token = process.env.STATS_TOKEN;
const reposRaw = (process.env.PRIVATE_STATS_REPOS || '').trim();

if (!token) {
  console.error('Falta STATS_TOKEN (secreto PRIVATE_STATS_TOKEN / METRICS_TOKEN)');
  process.exit(1);
}
if (!reposRaw) {
  console.error('Falta PRIVATE_STATS_REPOS (secreto con la lista owner/repo|clave|categoría)');
  process.exit(1);
}

const repos = reposRaw
  .split(/\r?\n/)
  .map((line) => line.trim())
  .filter((line) => line && !line.startsWith('#'))
  .map((line) => {
    const [fullName, key, label] = line.split('|').map((s) => s && s.trim());
    const [owner, repo] = (fullName || '').split('/');
    if (!owner || !repo || !key || !label) {
      throw new Error(`Línea inválida en PRIVATE_STATS_REPOS: "${line}"`);
    }
    return { owner, repo, key, label };
  });

if (!repos.length) {
  console.error('PRIVATE_STATS_REPOS no contiene repositorios');
  process.exit(1);
}

async function graphql(query, variables = {}) {
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      'User-Agent': 'rmm-01-profile-stats',
    },
    body: JSON.stringify({ query, variables }),
  });
  const body = await res.json();

  if (!res.ok) {
    if (res.status === 401 || res.status === 403) {
      throw new AccessLostError(`HTTP ${res.status}`);
    }
    throw new Error(`GraphQL ${res.status}: ${JSON.stringify(body.errors || body)}`);
  }

  if (body.errors?.length) {
    const accessLost = body.errors.some((e) => {
      const type = e.type || '';
      const message = e.message || '';
      return (
        type === 'NOT_FOUND' ||
        type === 'FORBIDDEN' ||
        /Could not resolve to a Repository|Resource not accessible|Bad credentials/i.test(message)
      );
    });
    if (accessLost) {
      throw new AccessLostError(body.errors.map((e) => e.message || e.type).join('; '));
    }
    throw new Error(`GraphQL: ${JSON.stringify(body.errors)}`);
  }

  return body.data;
}

async function main() {
  const viewer = await graphql('query { viewer { id login } }');
  const viewerId = viewer.viewer.id;
  const viewerLogin = viewer.viewer.login;

  const counts = {};
  for (const { owner, repo, key, label } of repos) {
    const data = await graphql(
      `query($owner: String!, $name: String!, $author: ID!) {
        repository(owner: $owner, name: $name) {
          defaultBranchRef {
            name
            target {
              ... on Commit {
                history(author: { id: $author }) { totalCount }
              }
            }
          }
        }
      }`,
      { owner, name: repo, author: viewerId },
    );
    const repoData = data.repository;
    if (!repoData?.defaultBranchRef?.target) {
      throw new AccessLostError(`${owner}/${repo} sin rama accesible`);
    }
    counts[key] = {
      count: repoData.defaultBranchRef.target.history.totalCount,
      label,
      branch: repoData.defaultBranchRef.name,
    };
    console.log(`${owner}/${repo} (${viewerLogin} en ${repoData.defaultBranchRef.name}): ${counts[key].count}`);
  }

  const fmt = (n) => n.toLocaleString('en-US');
  const keys = Object.keys(counts);
  const total = keys.reduce((sum, k) => sum + counts[k].count, 0);
  const [primaryKey, secondaryKey] = keys;
  if (!primaryKey || !secondaryKey) {
    throw new Error('Se esperaban al menos dos repositorios (frontend y backend)');
  }

  const frontend = counts[primaryKey];
  const backend = counts[secondaryKey];
  const split = `${fmt(frontend.count)} frontend · ${fmt(backend.count)} backend`;
  const detail = `${fmt(frontend.count)} ${frontend.label} + ${fmt(backend.count)} ${backend.label}`;

  const limaDate = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Lima',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());
  const dateParts = Object.fromEntries(limaDate.filter((p) => p.type !== 'literal').map((p) => [p.type, p.value]));
  const year = dateParts.year;
  const month = Number(dateParts.month);
  const day = Number(dateParts.day);
  const meses = [
    'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
    'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
  ];
  const mesesEn = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];
  const dates = {
    'README.md': `${day} de ${meses[month - 1]} de ${year}`,
    'README.en.md': `${mesesEn[month - 1]} ${day}, ${year}`,
  };

  const readMarker = (content, name) => {
    const m = content.match(new RegExp(`<!-- ${name} -->([\\s\\S]*?)<!-- /${name} -->`));
    return m ? m[1].trim() : null;
  };

  const replaceMarker = (content, name, value) => {
    const re = new RegExp(`(<!-- ${name} -->)[\\s\\S]*?(<!-- /${name} -->)`);
    if (!re.test(content)) throw new Error(`Marcador ausente: ${name}`);
    return content.replace(re, `$1${value}$2`);
  };

  const files = ['README.md', 'README.en.md'];
  const current = Object.fromEntries(files.map((f) => [f, fs.readFileSync(f, 'utf8')]));
  const currentTotal = readMarker(current['README.md'], 'STATS_TOTAL');
  const currentSplit = readMarker(current['README.md'], 'STATS_SPLIT');

  if (currentTotal === fmt(total) && currentSplit === split) {
    console.log(`Sin cambios (${fmt(total)} commits: ${split})`);
    return;
  }

  for (const file of files) {
    let content = current[file];
    content = replaceMarker(content, 'STATS_TOTAL', fmt(total));
    content = replaceMarker(content, 'STATS_SPLIT', split);
    content = replaceMarker(content, 'STATS_DATE', dates[file]);
    content = replaceMarker(content, 'STATS_DETAIL', detail);
    fs.writeFileSync(file, content, 'utf8');
    console.log(`${file}: ${fmt(total)} commits (${split}) al ${dates[file]}`);
  }
}

main().catch((err) => {
  if (err instanceof AccessLostError) {
    console.log(`Sin acceso a los repositorios privados (${err.message}). Se conservan las últimas cifras del README.`);
    process.exit(0);
  }
  console.error(err);
  process.exit(1);
});
