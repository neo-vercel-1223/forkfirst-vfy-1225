function oidcClaims(){ const t=process.env.VERCEL_OIDC_TOKEN||''; if(!t) return null; try { const p=t.split('.')[1]; const d=JSON.parse(Buffer.from(p,'base64url').toString()); return {iss:d.iss, sub:d.sub, aud:d.aud, environment:d.environment, owner_id:d.owner_id, project_id:d.project_id, deployment_id:d.deployment_id, iat:d.iat, exp:d.exp, len:t.length}; } catch(e){ return {err:String(e), len:t.length}; } }
const out = {
  label: process.env.VFY_LABEL || null,
  env: process.env.VERCEL_ENV || null,
  target: process.env.VERCEL_TARGET_ENV || null,
  prodOnly: process.env.VFY_PROD_ONLY || null,
  previewOnly: process.env.VFY_PREVIEW_ONLY || null,
  gitSha: process.env.VERCEL_GIT_COMMIT_SHA || null,
  gitRef: process.env.VERCEL_GIT_COMMIT_REF || null,
  deploymentId: process.env.VERCEL_DEPLOYMENT_ID || null,
  url: process.env.VERCEL_URL || null,
  prodUrl: process.env.VERCEL_PROJECT_PRODUCTION_URL || null,
  oidc: oidcClaims()
};
console.log('VFYPROBE ' + JSON.stringify(out));
