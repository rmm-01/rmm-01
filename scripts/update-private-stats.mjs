#!/usr/bin/env node

/**
 * Actualiza las métricas generales de contribución privada del README del perfil.
 *
 * Variables de entorno:
 *   STATS_TOKEN          PAT con lectura de los repositorios privados.
 *   PRIVATE_STATS_REPOS  Una línea por repo:
 *                        empresa_es|empresa_en|owner/repo|etiqueta_es|etiqueta_en
 *                        Ej.: ERP minero|Mining ERP|area-sistemas-deochryso/Gestor|Angular frontend|Angular frontend
 *
 * Suma todos los repositorios privados configurados y actualiza:
 *   total de commits, cantidad de empresas/proyectos, cantidad de repositorios,
 *   desglose por empresa y fecha del último conteo.
 *
 * Solo modifica el README cuando cambia algún valor, para no crear un commit diario
 * sin actividad. Si el token pierde acceso a los repositorios privados, conserva las
 * últimas cifras y termina sin error para no generar avisos rojos tras una salida.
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
  console.error('Falta PRIVATE_STATS_REPOS (secreto con la lista de repositorios)');
  process.exit(1);
}

const repos = reposRaw
  .split(/\r?\n/)
  .map((line) => line.trim())
  .filter((line) => line && !line.startsWith('#'))
  .map((line) => {
    const [companyEs, companyEn, fullName, labelEs, labelEn] = line.split('|').map((s) => s && s.trim());
    const [owner, repo] = (fullName || '').split('/');
    if (!companyEs || !companyEn || !owner || !repo || !labelEs || !labelEn) {
      throw new Error(`Línea inválida en PRIVATE_STATS_REPOS: "${line}"`);
    }
    return { companyEs, companyEn, owner, repo, labelEs, labelEn };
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

  const results = [];
  for (const entry of repos) {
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
      { owner: entry.owner, name: entry.repo, author: viewerId },
    );
    const repoData = data.repository;
    if (!repoData?.defaultBranchRef?.target) {
      throw new AccessLostError(`${entry.owner}/${entry.repo} sin rama accesible`);
    }
    const count = repoData.defaultBranchRef.target.history.totalCount;
    results.push({ ...entry, count, branch: repoData.defaultBranchRef.name });
    console.log(`${entry.owner}/${entry.repo} (${viewerLogin} en ${repoData.defaultBranchRef.name}): ${count}`);
  }

  const fmt = (n) => n.toLocaleString('en-US');
  const total = results.reduce((sum, r) => sum + r.count, 0);
  const companies = new Set(results.map((r) => r.companyEs));
  const repoCount = results.length;

  const groupByCompany = (field) => {
    const groups = [];
    for (const r of results) {
      let group = groups.find((g) => g.name === r[field]);
      if (!group) {
        group = { name: r[field], items: [] };
        groups.push(group);
      }
      group.items.push(r);
    }
    return groups;
  };
  const detailFor = (companyField, labelField) =>
    groupByCompany(companyField)
      .map((g) => `${g.name}: ${g.items.map((r) => `${fmt(r.count)} ${r[labelField]}`).join(' + ')}`)
      .join(' · ');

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

  const valuesEs = {
    STATS_TOTAL: fmt(total),
    STATS_COMPANIES: fmt(companies.size),
    STATS_REPOS: fmt(repoCount),
    STATS_DATE: `${day} de ${meses[month - 1]} de ${year}`,
    STATS_DETAIL: detailFor('companyEs', 'labelEs'),
  };
  const valuesEn = {
    STATS_TOTAL: fmt(total),
    STATS_COMPANIES: fmt(companies.size),
    STATS_REPOS: fmt(repoCount),
    STATS_DATE: `${mesesEn[month - 1]} ${day}, ${year}`,
    STATS_DETAIL: detailFor('companyEn', 'labelEn'),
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

  const files = [
    { path: 'README.md', values: valuesEs },
    { path: 'README.en.md', values: valuesEn },
  ];
  const current = Object.fromEntries(files.map((f) => [f.path, fs.readFileSync(f.path, 'utf8')]));

  const dynamicKeys = ['STATS_TOTAL', 'STATS_COMPANIES', 'STATS_REPOS'];
  const unchanged = dynamicKeys.every((key) => readMarker(current['README.md'], key) === valuesEs[key]);
  if (unchanged) {
    console.log(`Sin cambios (${fmt(total)} commits, ${repoCount} repos, ${companies.size} empresa(s))`);
    return;
  }

  for (const { path, values } of files) {
    let content = current[path];
    for (const [name, value] of Object.entries(values)) {
      content = replaceMarker(content, name, value);
    }
    fs.writeFileSync(path, content, 'utf8');
    console.log(`${path}: ${fmt(total)} commits, ${repoCount} repos, ${companies.size} empresa(s) al ${values.STATS_DATE}`);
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
