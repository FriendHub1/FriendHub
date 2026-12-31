import { createGuestSupportHandler } from "./xoxo-guest-support.js";

const SUPABASE_URL = "https://cxosofpxfmjkrhfabrqc.supabase.co";
const SUPABASE_KEY = "sb_publishable_TPezCBhcWobUpElquePVwg_WamONWCM";

const XOXO_UPDATE_NOTICE = `
<style id="xoxo-update-notice-style">
#xoxo-update-gate{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;padding:24px;background:radial-gradient(ellipse at 50% 20%,#673a91 0%,#321448 48%,#170b25 100%);color:#fff;text-align:center}
#xoxo-update-gate[hidden]{display:none!important}
#xoxo-update-gate .xoxo-update-card{width:min(560px,100%);padding:clamp(26px,5vw,48px);border:1px solid rgba(255,255,255,.2);border-radius:30px;background:rgba(35,15,55,.72);box-shadow:0 24px 80px rgba(0,0,0,.35);backdrop-filter:blur(14px)}
#xoxo-update-gate .xoxo-update-heart{font-size:48px;margin-bottom:12px}
#xoxo-update-gate h1{font-size:clamp(30px,6vw,46px);line-height:1.1;margin:0 0 16px;color:#ffe7ff}
#xoxo-update-gate p{font-size:16px;line-height:1.7;color:#f1e5fa;margin:0 auto 14px;max-width:440px}
#xoxo-update-gate .xoxo-update-coming{font-weight:800;color:#f8caff;margin-top:22px}
#xoxo-update-gate .xoxo-update-login{margin-top:26px;border:1px solid #e7b8ff;border-radius:999px;padding:11px 22px;background:linear-gradient(135deg,#c45ce8,#8c50d8);color:white;font-weight:800;cursor:pointer}
</style>
<div id="xoxo-update-gate" role="dialog" aria-modal="true" aria-labelledby="xoxo-update-title">
 <div class="xoxo-update-card"><div class="xoxo-update-heart" aria-hidden="true">💜</div>
 <h1 id="xoxo-update-title">We're getting a makeover!</h1>
 <p id="xoxo-update-message">XOXO Avenue is currently undergoing updates as we work on creating a better experience.</p>
 <p id="xoxo-update-coming">A new chapter is coming. ✨</p>
 <button type="button" class="xoxo-update-login" id="xoxo-update-login">Already have an account? Log in</button></div>
</div>
<script id="xoxo-update-mode-v1">
(function(){
 'use strict';
 window.XOXO_SIGNUPS_PAUSED=true;
 var copy={
 en:{title:"We're getting a makeover!",message:"XOXO Avenue is currently undergoing updates as we work on creating a better experience.",coming:"A new chapter is coming. ✨",login:"Already have an account? Log in",blocked:"New account registration is temporarily unavailable while we update XOXO Avenue."},
 es:{title:"¡Estamos renovando XOXO Avenue!",message:"Estamos actualizando XOXO Avenue para ofrecerte una experiencia aún mejor.",coming:"Una nueva etapa está por llegar. ✨",login:"¿Ya tienes una cuenta? Inicia sesión",blocked:"Los nuevos registros están temporalmente desactivados mientras actualizamos XOXO Avenue."},
 "pt-BR":{title:"Estamos renovando!",message:"O XOXO Avenue está passando por atualizações para oferecer uma experiência ainda melhor.",coming:"Uma nova fase está chegando. ✨",login:"Já tem uma conta? Entrar",blocked:"Os novos cadastros estão temporariamente indisponíveis durante a atualização do XOXO Avenue."},
 fr:{title:"Nous faisons peau neuve !",message:"XOXO Avenue est en cours de mise à jour afin de vous offrir une meilleure expérience.",coming:"Un nouveau chapitre arrive. ✨",login:"Vous avez déjà un compte ? Connexion",blocked:"Les nouvelles inscriptions sont temporairement suspendues pendant la mise à jour de XOXO Avenue."},
 pl:{title:"Odświeżamy XOXO Avenue!",message:"Aktualizujemy XOXO Avenue, aby zapewnić jeszcze lepsze wrażenia.",coming:"Nadchodzi nowy rozdział. ✨",login:"Masz już konto? Zaloguj się",blocked:"Nowa rejestracja jest tymczasowo niedostępna podczas aktualizacji XOXO Avenue."},
 de:{title:"Wir gestalten alles neu!",message:"XOXO Avenue wird derzeit aktualisiert, damit wir ein noch besseres Erlebnis bieten können.",coming:"Ein neues Kapitel beginnt bald. ✨",login:"Du hast bereits ein Konto? Anmelden",blocked:"Neue Registrierungen sind während der Aktualisierung von XOXO Avenue vorübergehend nicht möglich."},
 nb:{title:"Vi fornyer XOXO Avenue!",message:"XOXO Avenue oppdateres for å gi deg en enda bedre opplevelse.",coming:"Et nytt kapittel er på vei. ✨",login:"Har du allerede en konto? Logg inn",blocked:"Nye registreringer er midlertidig stengt mens XOXO Avenue oppdateres."},
 cs:{title:"Vylepšujeme XOXO Avenue!",message:"XOXO Avenue právě aktualizujeme, abychom vám nabídli ještě lepší zážitek.",coming:"Brzy začne nová kapitola. ✨",login:"Už máte účet? Přihlaste se",blocked:"Nové registrace jsou během aktualizace XOXO Avenue dočasně pozastaveny."},
 sv:{title:"Vi förnyar XOXO Avenue!",message:"XOXO Avenue uppdateras just nu för att ge dig en ännu bättre upplevelse.",coming:"Ett nytt kapitel är på väg. ✨",login:"Har du redan ett konto? Logga in",blocked:"Nya registreringar är tillfälligt pausade medan XOXO Avenue uppdateras."},
 it:{title:"Stiamo rinnovando XOXO Avenue!",message:"XOXO Avenue è in fase di aggiornamento per offrirti un'esperienza ancora migliore.",coming:"Un nuovo capitolo sta arrivando. ✨",login:"Hai già un account? Accedi",blocked:"Le nuove registrazioni sono temporaneamente sospese durante l'aggiornamento di XOXO Avenue."}
 };
 var lang="en";try{lang=localStorage.getItem("friendhub_language")||"en"}catch(e){}
 if(lang==="pt")lang="pt-BR";if(lang==="no")lang="nb";var t=copy[lang]||copy.en;
 var gate=document.getElementById("xoxo-update-gate");
 if(gate){
  document.getElementById("xoxo-update-title").textContent=t.title;
  document.getElementById("xoxo-update-message").textContent=t.message;
  document.getElementById("xoxo-update-coming").textContent=t.coming;
  document.getElementById("xoxo-update-login").textContent=t.login;
  document.getElementById("xoxo-update-login").addEventListener("click",function(){gate.hidden=true;if(typeof window.openAuth==="function")window.openAuth("login")});
  if(typeof currentUser!=="undefined"&&currentUser)gate.hidden=true;
 }
 window.xoxoUpdateSignupBlockedMessage=function(){return t.blocked};
 if(typeof window.openAuth==="function"){
  var oldOpenAuth=window.openAuth;
  window.openAuth=function(mode){if(mode==="signup"&&window.XOXO_SIGNUPS_PAUSED){if(typeof window.showAuthMessage==="function")window.showAuthMessage(t.blocked,"error");return}return oldOpenAuth.apply(this,arguments)};
 }
 if(typeof window.toggleAuthMode==="function"){
  var oldToggle=window.toggleAuthMode;
  window.toggleAuthMode=function(){if(window.XOXO_SIGNUPS_PAUSED){if(typeof window.showAuthMessage==="function")window.showAuthMessage(t.blocked,"error");return}return oldToggle.apply(this,arguments)};
 }
 if(typeof window.submitAuth==="function"){
  var oldSubmit=window.submitAuth;
  window.submitAuth=function(){if(window.XOXO_SIGNUPS_PAUSED){if(typeof window.showAuthMessage==="function")window.showAuthMessage(t.blocked,"error");return}return oldSubmit.apply(this,arguments)};
 }
})();
</script>`;
function injectXoxoUpdateNotice(response) {
  return new HTMLRewriter()
    .on("head", { element(element) { element.append(XOXO_UPDATE_NOTICE.slice(0, XOXO_UPDATE_NOTICE.indexOf("<div id=")), { html: true }); } })
    .on("body", { element(element) { element.append(XOXO_UPDATE_NOTICE.slice(XOXO_UPDATE_NOTICE.indexOf("<div id=")), { html: true }); } })
    .transform(response);
}


function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/*
 * ==========================================
 * PUBLIC PROFILE
 * ==========================================
 */

async function getPublicProfileIdByUsername(username) {
  const normalized = String(username || "").trim().replace(/^@+/, "");
  if (!normalized) return null;

  try {
    const response = await fetch(
      `${SUPABASE_URL}/rest/v1/rpc/get_public_profile_id_by_username`,
      {
        method: "POST",
        headers: {
          apikey: SUPABASE_KEY,
          "Content-Type": "application/json",
          Accept: "application/json",
          "Accept-Profile": "public",
          "Content-Profile": "public",
        },
        body: JSON.stringify({ target_username: normalized }),
      }
    );

    if (response.ok) {
      const rows = await response.json();
      // Ambiguous matches are rejected instead of selecting an arbitrary account.
      if (Array.isArray(rows) && rows.length === 1 && rows[0]?.user_id) {
        return String(rows[0].user_id);
      }
      // An empty successful RPC response is authoritative (unknown/private/admin account).
      return null;
    }

    console.error("XOXO username RPC unavailable:", response.status);
    // Compatibility fallback for projects where the lookup migration has not
    // yet been applied. The public profile view is already exposed to anon
    // clients for discovery; still require one exact case-insensitive match.
    const fallbackUrl = new URL(`${SUPABASE_URL}/rest/v1/friendhub_public_profiles`);
    fallbackUrl.searchParams.set("select", "user_id,username");
    fallbackUrl.searchParams.set("username", `ilike.@${normalized}`);
    fallbackUrl.searchParams.set("limit", "2");
    const fallback = await fetch(fallbackUrl.toString(), {
      headers: {
        apikey: SUPABASE_KEY,
        Accept: "application/json",
      },
    });
    if (!fallback.ok) {
      console.error("XOXO public username fallback failed:", fallback.status);
      return null;
    }
    const candidates = await fallback.json();
    const matches = Array.isArray(candidates)
      ? candidates.filter(row =>
          String(row.username || "").trim().replace(/^@+/, "").toLowerCase() === normalized.toLowerCase()
          && row.user_id
        )
      : [];
    return matches.length === 1 ? String(matches[0].user_id) : null;
  } catch (error) {
    console.error("XOXO username profile lookup error:", error);
    return null;
  }
}
async function getPublicProfile(userId) {
  try {
    const response = await fetch(
      `${SUPABASE_URL}/rest/v1/rpc/get_public_profile`,
      {
        method: "POST",
        headers: {
          apikey: SUPABASE_KEY,
          "Content-Type": "application/json",
          Accept: "application/json",
          "Accept-Profile": "public",
          "Content-Profile": "public",
        },
        body: JSON.stringify({
          target_user_id: userId,
        }),
      }
    );

    if (!response.ok) {
      console.error(
        "XOXO profile RPC failed:",
        response.status,
        await response.text()
      );
      return null;
    }

    const rows = await response.json();

    if (!Array.isArray(rows) || !rows.length) {
      console.error(
        "XOXO profile RPC returned no profile:",
        userId
      );
      return null;
    }

    return rows[0];
  } catch (error) {
    console.error(
      "XOXO profile RPC error:",
      error
    );

    return null;
  }
}

async function getPublicSharedPost(postId) {
  try {
    const response = await fetch(SUPABASE_URL + "/rest/v1/rpc/get_public_shared_post", {
      method: "POST",
      headers: {apikey: SUPABASE_KEY, Authorization: "Bearer " + SUPABASE_KEY,
        "Content-Type":"application/json", Accept:"application/json",
        "Accept-Profile":"public", "Content-Profile":"public"},
      body: JSON.stringify({target_post_id:postId})
    });
    if (!response.ok) return null;
    const rows = await response.json();
    return Array.isArray(rows) ? rows[0] || null : null;
  } catch(error) { console.error("XOXO shared post preview:",error); return null; }
}

async function serveSharedPostImage(postId) {
  const post = await getPublicSharedPost(postId);
  if (!post || String(post.media_type || "").toLowerCase() !== "image") {
    return new Response("Image not available", {status:404});
  }
  const media = String(post.media_url || "").trim();
  let source;
  try {
    source = new URL(media);
    if (source.protocol !== "https:" ||
        source.hostname !== new URL(SUPABASE_URL).hostname ||
        !source.pathname.startsWith("/storage/v1/object/public/")) {
      return new Response("Image not available", {status:404});
    }
  } catch (_) { return new Response("Image not available", {status:404}); }
  try {
    // Prefer a smaller JPEG; if Cloudflare image resizing is unavailable,
    // return the original public image from our own domain.
    let response = await fetch(source.href, {cf:{image:{width:600,fit:"scale-down",format:"jpeg",quality:80}}});
    let contentType = String(response.headers.get("content-type") || "").split(";")[0].trim().toLowerCase();
    if (!response.ok || !contentType.startsWith("image/")) {
      response = await fetch(source.href);
      contentType = String(response.headers.get("content-type") || "").split(";")[0].trim().toLowerCase();
    }
    if (!response.ok || !contentType.startsWith("image/")) {
      return new Response("Image unavailable", {status:502});
    }
    return new Response(response.body, {headers:{
      "Content-Type":contentType,
      "Cache-Control":"public, max-age=3600",
      "X-Content-Type-Options":"nosniff",
      "X-XOXO-Worker":"shared-post-image"
    }});
  } catch (error) {
    console.error("XOXO shared post image:", error);
    return new Response("Image unavailable", {status:502});
  }
}

function makeDescription(profile) {
  const bio = String(profile?.bio || "").trim();

  if (bio) {
    return bio.slice(0, 180);
  }

  const lookingFor = String(
    profile?.looking_for || ""
  ).trim();

  if (lookingFor) {
    return `Looking for ${lookingFor} on XOXO Avenue.`;
  }

  return "Meet people, make friends, and discover communities on XOXO Avenue.";
}

function getProfileImageUrl(
  profile,
  origin,
  userId
) {
  const photo = String(
    profile?.profile_photo || ""
  ).trim();

  if (photo.startsWith("data:image/")) {
    return `${origin}/profile-preview-image/${encodeURIComponent(
      userId
    )}`;
  }

  if (
    photo.startsWith("https://") ||
    photo.startsWith("http://")
  ) {
    // Restore the direct public photo URL used by the working October 3 preview.
    return photo;
  }

  return `${origin}/xoxoavenue-social.png`;
}

function decodeBase64Image(dataUrl) {
  const match = String(dataUrl || "").match(
    /^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/
  );

  if (!match) {
    return null;
  }

  try {
    const contentType = match[1];
    const base64 = match[2].replace(/\s/g, "");
    const binary = atob(base64);

    const bytes = new Uint8Array(
      binary.length
    );

    for (
      let i = 0;
      i < binary.length;
      i++
    ) {
      bytes[i] =
        binary.charCodeAt(i);
    }

    return {
      contentType,
      bytes,
    };
  } catch (error) {
    console.error(
      "XOXO base64 image decode failed:",
      error
    );

    return null;
  }
}

async function serveProfileImage(userId) {
  const profile =
    await getPublicProfile(userId);

  if (!profile) {
    return new Response(
      "Profile image not found",
      {
        status: 404,
        headers: {
          "Content-Type":
            "text/plain; charset=utf-8",
          "Cache-Control":
            "no-store",
          "X-XOXO-Worker":
            "profile-image-profile-not-found",
        },
      }
    );
  }

  const photo = String(
    profile.profile_photo || ""
  ).trim();

  if (
    photo.startsWith("https://") ||
    photo.startsWith("http://")
  ) {
    // Serve a JPEG from our domain for social crawlers instead of a WebP redirect.
    try {
      const photoUrl = new URL(photo);
      if (photoUrl.protocol !== "https:" || photoUrl.hostname !== new URL(SUPABASE_URL).hostname || !photoUrl.pathname.startsWith("/storage/v1/object/public/profile-photos/")) {
        return new Response("Image unavailable", {status:404});
      }
      const img = await fetch(photo, {cf:{image:{width:600,fit:"scale-down",format:"jpeg",quality:85}}});
      if (img.ok && (img.headers.get("content-type") || "").includes("image/jpeg")) {
        return new Response(img.body, {headers:{"Content-Type":"image/jpeg","Cache-Control":"public, max-age=3600","X-XOXO-Worker":"profile-preview-jpeg"}});
      }
    } catch (error) { console.error("Preview image failed",error); }
    return Response.redirect(photo,302);
  }

  const decoded =
    decodeBase64Image(photo);

  if (!decoded) {
    return new Response(
      "Profile image not available",
      {
        status: 404,
        headers: {
          "Content-Type":
            "text/plain; charset=utf-8",
          "Cache-Control":
            "no-store",
          "X-XOXO-Worker":
            "profile-image-invalid",
        },
      }
    );
  }

  return new Response(
    decoded.bytes,
    {
      status: 200,
      headers: {
        "Content-Type":
          decoded.contentType,
        "Cache-Control":
          "public, max-age=3600",
        "X-Content-Type-Options":
          "nosniff",
        "X-XOXO-Worker":
          "profile-image",
      },
    }
  );
}

function injectPreview(
  response,
  metadata
) {
  return new HTMLRewriter()

    .on("title", {
      element(element) {
        element.setInnerContent(metadata.title);
      },
    })

    // Remove generic social tags before injecting the page-specific preview.
    // Otherwise WhatsApp can choose the original logo/title instead.
    .on('meta[property^="og:"]', {
      element(element) { element.remove(); },
    })
    .on('meta[name^="twitter:"]', {
      element(element) { element.remove(); },
    })

    .on(
      'meta[name="description"]',
      {
        element(element) {
          element.setAttribute(
            "content",
            metadata.description
          );
        },
      }
    )

    .on("head", {
      element(element) {
        element.prepend(
          `
<meta property="og:type" content="${escapeHtml(metadata.type || "website")}">
<meta property="og:title" content="${escapeHtml(
            metadata.title
          )}">
<meta property="og:description" content="${escapeHtml(
            metadata.description
          )}">
<meta property="og:image" content="${escapeHtml(
            metadata.image
          )}">
<meta property="og:image:secure_url" content="${escapeHtml(
            metadata.image
          )}">
<meta property="og:image:alt" content="${escapeHtml(
            metadata.title
          )}">
<meta property="og:url" content="${escapeHtml(
            metadata.url
          )}">
<meta property="og:image:type" content="${escapeHtml(metadata.imageType || "image/jpeg")}">
<meta property="og:site_name" content="XOXO Avenue">

<meta name="twitter:card" content="summary">
<meta name="twitter:title" content="${escapeHtml(
            metadata.title
          )}">
<meta name="twitter:description" content="${escapeHtml(
            metadata.description
          )}">
<meta name="twitter:image" content="${escapeHtml(
            metadata.image
          )}">
`,
          {
            html: true,
          }
        );
      },
    })

    .on("head", {
      element(element) {
        element.append(`
<script id="xoxo-localized-share-hotfix-v2">
(function(){
  try {
    var rawLang=String(new URL(location.href).searchParams.get("lang")||localStorage.getItem("friendhub_language")||document.documentElement.lang||"en").trim().toLowerCase().replace(/_/g,"-");
    var lang=rawLang.split("-")[0];
    if(rawLang==="pt"||rawLang.indexOf("pt-")===0) lang="pt-br";
    if(rawLang==="no"||rawLang==="nb"||rawLang.indexOf("nb-")===0) lang="nb";
    var messages={
      es:"¡Únete a mí en XOXO Avenue! Conoce personas, descubre comunidades y haz nuevos amigos.",
      en:"Join me on XOXO Avenue — meet people, discover communities and make new friends!",
      "pt-br":"Junte-se a mim no XOXO Avenue! Conheça pessoas, descubra comunidades e faça novas amizades.",
      fr:"Rejoins-moi sur XOXO Avenue ! Rencontre de nouvelles personnes, découvre des communautés et fais de nouveaux amis.",
      pl:"Dołącz do mnie na XOXO Avenue! Poznawaj ludzi, odkrywaj społeczności i nawiązuj nowe znajomości.",
      de:"Komm zu XOXO Avenue — lerne neue Menschen kennen, entdecke Communities und finde neue Freunde!",
      nb:"Bli med meg på XOXO Avenue! Møt nye mennesker, oppdag fellesskap og få nye venner.",
      cs:"Přidej se ke mně na XOXO Avenue! Poznávej nové lidi, objevuj komunity a navazuj přátelství.",
      sv:"Häng med mig på XOXO Avenue — träffa nya människor, upptäck gemenskaper och få nya vänner!",
      it:"Unisciti a me su XOXO Avenue — conosci nuove persone, scopri community e fai nuove amicizie!"
    };
    var localized=messages[lang];
    if(!localized) return;
    function rewrite(value){
      try{
        if(typeof value!=="string" || !/whatsapp\.com|wa\.me/i.test(value)) return value;
        var u=new URL(value,location.href);
        if(!/whatsapp\.com|wa\.me/i.test(u.hostname)) return value;
        u.searchParams.set("text",localized+"\n\nhttps://xoxoavenue.com/?lang="+encodeURIComponent(lang)+"&xoxo_share=1&xoxo_v=20261027z10");
        return u.href;
      }catch(_){ return value; }
    }
    var oldOpen=window.open;
    window.open=function(url){
      var args=Array.prototype.slice.call(arguments);
      if(typeof args[0]==="string") args[0]=rewrite(args[0]);
      return oldOpen.apply(window,args);
    };
    document.addEventListener("click",function(e){
      var a=e.target&&e.target.closest?e.target.closest("a"):null;
      if(!a) return;
      var href=a.href||a.getAttribute("href")||"";
      var fixed=rewrite(href);
      if(fixed!==href){
        e.preventDefault();
        e.stopImmediatePropagation();
        window.open(fixed,"_blank","noopener,noreferrer");
      }
    },true);
  }catch(_){}
})();
</script>`, {html:true});
      }
    })

    .transform(response);
}

/*
 * ==========================================
 * GENERAL JSON RESPONSE
 * ==========================================
 */

function jsonResponse(
  data,
  status = 200
) {
  return new Response(
    JSON.stringify(data),
    {
      status,
      headers: {
        "Content-Type":
          "application/json; charset=utf-8",
        "Cache-Control":
          "no-store",
      },
    }
  );
}

/*
 * ==========================================
 * AUTHENTICATION
 * ==========================================
 */

async function getAuthenticatedUser(
  request
) {
  const authorization =
    request.headers.get(
      "Authorization"
    ) || "";

  if (
    !authorization.startsWith(
      "Bearer "
    )
  ) {
    return null;
  }

  const token =
    authorization
      .slice(7)
      .trim();

  if (!token) {
    return null;
  }

  const response =
    await fetch(
      `${SUPABASE_URL}/auth/v1/user`,
      {
        headers: {
          apikey:
            SUPABASE_KEY,
          Authorization:
            `Bearer ${token}`,
        },
      }
    );

  if (!response.ok) {
    return null;
  }

  return response.json();
}

async function getAuthUserById(
  userId,
  env
) {
  const response =
    await fetch(
      `${SUPABASE_URL}/auth/v1/admin/users/${encodeURIComponent(
        userId
      )}`,
      {
        headers: {
          apikey:
            env.SUPABASE_SECRET_KEY,
          Authorization:
            `Bearer ${env.SUPABASE_SECRET_KEY}`,
        },
      }
    );

  if (!response.ok) {
    console.error(
      "XOXO support auth user lookup failed:",
      response.status,
      await response.text()
    );

    return null;
  }

  return response.json();
}

/*
 * ==========================================
 * SUPPORT CASE
 * ==========================================
 */

async function getSupportCase(
  caseId,
  env
) {
  const response =
    await fetch(
      `${SUPABASE_URL}/rest/v1/support_cases?id=eq.${encodeURIComponent(
        caseId
      )}&select=id,case_number,user_id,guest_email,status`,
      {
        headers: {
          apikey:
            env.SUPABASE_SECRET_KEY,
          Authorization:
            `Bearer ${env.SUPABASE_SECRET_KEY}`,
          "Accept-Profile":
            "public",
        },
      }
    );

  if (!response.ok) {
    console.error(
      "XOXO support case lookup failed:",
      response.status,
      await response.text()
    );

    return null;
  }

  const rows =
    await response.json();

  return Array.isArray(rows) &&
    rows.length
    ? rows[0]
    : null;
}

async function getSupportCaseByNumber(
  caseNumber,
  env
) {
  const response =
    await fetch(
      `${SUPABASE_URL}/rest/v1/support_cases?case_number=eq.${encodeURIComponent(
        caseNumber
      )}&select=id,case_number,user_id,guest_email,status`,
      {
        headers: {
          apikey:
            env.SUPABASE_SECRET_KEY,
          Authorization:
            `Bearer ${env.SUPABASE_SECRET_KEY}`,
          "Accept-Profile":
            "public",
        },
      }
    );

  if (!response.ok) {
    console.error(
      "XOXO support case number lookup failed:",
      response.status,
      await response.text()
    );

    return null;
  }

  const rows =
    await response.json();

  return Array.isArray(rows) &&
    rows.length
    ? rows[0]
    : null;
}

/*
 * ==========================================
 * RESEND OUTGOING EMAIL
 * ==========================================
 */

async function sendResendEmail(
  env,
  payload
) {
  const response =
    await fetch(
      "https://api.resend.com/emails",
      {
        method: "POST",
        headers: {
          Authorization:
            `Bearer ${env.RESEND_API_KEY}`,
          "Content-Type":
            "application/json",
        },
        body:
          JSON.stringify(
            payload
          ),
      }
    );

  const text =
    await response.text();

  let data = {};

  try {
    data = text
      ? JSON.parse(text)
      : {};
  } catch {
    data = {
      raw: text,
    };
  }

  if (!response.ok) {
    console.error(
      "XOXO Resend email failed:",
      response.status,
      data
    );

    return {
      ok: false,
      status:
        response.status,
    };
  }

  return {
    ok: true,
    data,
  };
}

/*
 * ==========================================
 * RESEND INBOUND EMAIL
 * ==========================================
 */

async function getReceivedEmail(
  emailId,
  env
) {
  const response =
    await fetch(
      `https://api.resend.com/emails/receiving/${encodeURIComponent(
        emailId
      )}`,
      {
        headers: {
          Authorization:
            `Bearer ${env.RESEND_INBOUND_API_KEY}`,
          Accept:
            "application/json",
        },
      }
    );

  const text =
    await response.text();

  let data = {};

  try {
    data = text
      ? JSON.parse(text)
      : {};
  } catch {
    data = {
      raw: text,
    };
  }

  if (!response.ok) {
    console.error(
      "XOXO received email lookup failed:",
      response.status,
      data
    );

    return null;
  }

  return data;
}

/*
 * ==========================================
 * WEBHOOK SIGNATURE
 * ==========================================
 */

function decodeBase64(
  value
) {
  try {
    const normalized =
      String(value || "")
        .replace(
          /-/g,
          "+"
        )
        .replace(
          /_/g,
          "/"
        );

    const padded =
      normalized +
      "=".repeat(
        (4 -
          (normalized.length %
            4)) %
          4
      );

    const binary =
      atob(padded);

    const bytes =
      new Uint8Array(
        binary.length
      );

    for (
      let i = 0;
      i < binary.length;
      i++
    ) {
      bytes[i] =
        binary.charCodeAt(
          i
        );
    }

    return bytes;
  } catch {
    return null;
  }
}

async function verifyResendWebhook(
  rawBody,
  request,
  env
) {
  const secret =
    String(
      env.RESEND_WEBHOOK_SECRET ||
        ""
    ).trim();

  const svixId =
    String(
      request.headers.get(
        "svix-id"
      ) || ""
    ).trim();

  const svixTimestamp =
    String(
      request.headers.get(
        "svix-timestamp"
      ) || ""
    ).trim();

  const svixSignature =
    String(
      request.headers.get(
        "svix-signature"
      ) || ""
    ).trim();

  if (
    !secret ||
    !svixId ||
    !svixTimestamp ||
    !svixSignature
  ) {
    return false;
  }

  const timestampNumber =
    Number(
      svixTimestamp
    );

  if (
    !Number.isFinite(
      timestampNumber
    ) ||
    Math.abs(
      Date.now() / 1000 -
        timestampNumber
    ) > 300
  ) {
    return false;
  }

  const secretValue =
    secret.startsWith(
      "whsec_"
    )
      ? secret.slice(6)
      : secret;

  const secretBytes =
    decodeBase64(
      secretValue
    );

  if (!secretBytes) {
    return false;
  }

  const signedContent =
    `${svixId}.${svixTimestamp}.${rawBody}`;

  const key =
    await crypto.subtle.importKey(
      "raw",
      secretBytes,
      {
        name: "HMAC",
        hash: "SHA-256",
      },
      false,
      ["verify"]
    );

  const data =
    new TextEncoder().encode(
      signedContent
    );

  const signatures =
    svixSignature
      .split(" ")
      .map(
        (item) =>
          item.trim()
      )
      .filter(Boolean);

  for (
    const item of signatures
  ) {
    const parts =
      item.split(",");

    if (
      parts.length !== 2 ||
      parts[0] !== "v1"
    ) {
      continue;
    }

    const signatureBytes =
      decodeBase64(
        parts[1]
      );

    if (!signatureBytes) {
      continue;
    }

    const valid =
      await crypto.subtle.verify(
        "HMAC",
        key,
        signatureBytes,
        data
      );

    if (valid) {
      return true;
    }
  }

  return false;
}

/*
 * ==========================================
 * EMAIL HELPERS
 * ==========================================
 */

function extractEmailAddress(
  value
) {
  const text =
    String(value || "")
      .trim();

  const match =
    text.match(
      /<([^<>@\s]+@[^<>@\s]+)>/
    );

  if (match) {
    return match[1]
      .toLowerCase();
  }

  const direct =
    text.match(
      /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i
    );

  return direct
    ? direct[0].toLowerCase()
    : "";
}

function getCaseNumberFromInbound(
  event
) {
  const recipients =
    Array.isArray(
      event?.data?.to
    )
      ? event.data.to
      : event?.data?.to
        ? [event.data.to]
        : [];

  for (
    const recipient of recipients
  ) {
    const address =
      extractEmailAddress(
        recipient
      );

    const match =
      address.match(
        /^case-(\d+)@reply\.xoxoavenue\.com$/i
      );

    if (match) {
      return match[1];
    }
  }

  const subject =
    String(
      event?.data?.subject ||
        ""
    );

  const subjectMatch =
    subject.match(
      /\[##(\d+)##\]/
    );

  return subjectMatch
    ? subjectMatch[1]
    : null;
}

/*
 * ==========================================
 * CLEAN QUOTED EMAIL REPLIES
 * ==========================================
 */

function cleanInboundEmailReply(value) {
  let text = String(value || "")
    .replace(/\r\n?/g, "\n")
    .trim();

  if (!text) {
    return "";
  }

  const lines = text.split("\n");
  const kept = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();
    const nextTrimmed =
      i + 1 < lines.length
        ? lines[i + 1].trim()
        : "";

    /*
     * Gmail sometimes wraps its quoted-reply separator:
     * "On Tue, ... <support@...>"
     * "wrote:"
     */
    /*
     * Gmail may split the quoted header across several lines.
     * Once a line begins with "On " in an email reply, the
     * previous conversation starts there, so discard it and
     * everything after it.
     */
    const gmailWrappedSeparator =
      /^On\s+/i.test(trimmed) ||
      /^El\s+/i.test(trimmed);

    if (
      gmailWrappedSeparator ||
      /^On .+ wrote:\s*$/i.test(trimmed) ||
      /^El .+ escribió:\s*$/i.test(trimmed) ||
      /^Le .+ a écrit\s*:\s*$/i.test(trimmed) ||
      /^Am .+ schrieb .+:\s*$/i.test(trimmed) ||
      /^Em .+ escreveu:\s*$/i.test(trimmed) ||
      /^-{2,}\s*Original Message\s*-{2,}$/i.test(trimmed) ||
      /^-{2,}\s*Mensaje original\s*-{2,}$/i.test(trimmed) ||
      /^From:\s.+/i.test(trimmed) ||
      /^De:\s.+/i.test(trimmed)
    ) {
      break;
    }

    if (/^>/.test(trimmed)) {
      break;
    }

    kept.push(line);
  }

  return kept
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/*
 * ==========================================
 * SAVE INBOUND SUPPORT MESSAGE
 * ==========================================
 */

async function insertInboundSupportMessage(
  supportCase,
  senderId,
  senderType,
  message,
  inboundEmailId,
  env
) {
  const payload = {
    case_id: supportCase.id,
    sender_id: senderId,
    sender_type: senderType,
    message: message,
    inbound_email_id: inboundEmailId,
  };

  console.log(
    "XOXO attempting support_messages insert:",
    JSON.stringify(payload)
  );

  const response = await fetch(
    `${SUPABASE_URL}/rest/v1/support_messages`,
    {
      method: "POST",
      headers: {
        apikey: env.SUPABASE_SECRET_KEY,
        Authorization: `Bearer ${env.SUPABASE_SECRET_KEY}`,
        "Content-Type": "application/json",
        "Content-Profile": "public",
        "Accept-Profile": "public",
        Prefer: "return=minimal",
      },
      body: JSON.stringify(payload),
    }
  );

  const responseText = await response.text();

  console.log(
    "XOXO support_messages response:",
    response.status,
    responseText
  );

  if (!response.ok) {
    if (
      response.status === 409 &&
      responseText.includes("23505") &&
      responseText.includes("inbound_email_id")
    ) {
      return {
        ok: true,
        duplicate: true,
        status: response.status,
        error: null,
      };
    }

    return {
      ok: false,
      duplicate: false,
      status: response.status,
      error: responseText,
    };
  }

  return {
    ok: true,
    duplicate: false,
    status: response.status,
    error: null,
  };
}

/*
 * ==========================================
 * INBOUND SUPPORT EMAIL
 * ==========================================
 */

async function handleSupportEmailInbound(
  request,
  env
) {
  if (
    request.method !==
    "POST"
  ) {
    return jsonResponse(
      {
        ok: false,
        error:
          "Method not allowed",
      },
      405
    );
  }

  if (
    !env.RESEND_WEBHOOK_SECRET ||
    !env.RESEND_INBOUND_API_KEY ||
    !env.SUPABASE_SECRET_KEY ||
    !env.RESEND_API_KEY
  ) {
    console.error(
      "XOXO inbound email secrets are missing"
    );

    return jsonResponse(
      {
        ok: false,
        error:
          "Server configuration error",
      },
      500
    );
  }

  /*
   * Read raw webhook body.
   */

  const rawBody =
    await request.text();

  /*
   * Verify Resend/Svix signature.
   */

  let verified =
    false;

  try {
    verified =
      await verifyResendWebhook(
        rawBody,
        request,
        env
      );
  } catch (error) {
    console.error(
      "XOXO Resend webhook verification error:",
      error
    );
  }

  if (!verified) {
    return jsonResponse(
      {
        ok: false,
        error:
          "Invalid webhook signature",
      },
      400
    );
  }

  /*
   * Parse webhook.
   */

  let event;

  try {
    event =
      JSON.parse(
        rawBody
      );
  } catch {
    return jsonResponse(
      {
        ok: false,
        error:
          "Invalid JSON",
      },
      400
    );
  }

  /*
   * Ignore other Resend events.
   */

  if (
    event?.type !==
    "email.received"
  ) {
    return jsonResponse({
      ok: true,
      ignored: true,
    });
  }

  /*
   * Get received email ID.
   */

  const emailId =
    String(
      event?.data?.email_id ||
        ""
    ).trim();

  if (!emailId) {
    return jsonResponse(
      {
        ok: false,
        error:
          "Missing received email ID",
      },
      400
    );
  }

  /*
   * Determine case number.
   */

  const caseNumber =
    getCaseNumberFromInbound(
      event
    );

  if (!caseNumber) {
    console.error(
      "XOXO could not determine support case:",
      event?.data?.to,
      event?.data?.subject
    );

    return jsonResponse(
      {
        ok: false,
        error:
          "Support case could not be determined",
      },
      400
    );
  }

  /*
   * Find support case.
   */

  const supportCase =
    await getSupportCaseByNumber(
      caseNumber,
      env
    );

  if (!supportCase) {
    return jsonResponse(
      {
        ok: false,
        error:
          "Support case not found",
      },
      404
    );
  }

  /*
   * Retrieve complete email from Resend.
   */

  const receivedEmail =
    await getReceivedEmail(
      emailId,
      env
    );

  if (!receivedEmail) {
    return jsonResponse(
      {
        ok: false,
        error:
          "Could not retrieve received email",
      },
      502
    );
  }

  /*
   * Determine sender.
   */

  const sender =
    extractEmailAddress(
      receivedEmail.from ||
        event?.data?.from
    );

  if (!sender) {
    return jsonResponse(
      {
        ok: false,
        error:
          "Sender email not found",
      },
      400
    );
  }

  /*
   * Confirm the sender owns this case.
   */

  const authUser = supportCase.user_id ? await getAuthUserById(supportCase.user_id, env) : null;
  const expectedEmail = String(authUser?.email || supportCase.guest_email || "").trim().toLowerCase();

  const XOXO_SUPPORT_GMAIL =
    "xoxoavenuesupport@gmail.com";
  const XOXO_ADMIN_USER_ID =
    "d9ea1914-fdba-465c-9700-5e640ff48763";

  const isAdminSender =
    sender === XOXO_SUPPORT_GMAIL;
  const isUserSender =
    Boolean(expectedEmail) &&
    sender === expectedEmail;

  if (!isAdminSender && !isUserSender) {
    console.error(
      "XOXO inbound sender mismatch:",
      { sender, expectedEmail, caseNumber }
    );
    return jsonResponse(
      {
        ok: false,
        error:
          "Sender does not belong to support case",
      },
      403
    );
  }

  /*
   * Extract message body.
   */

  let message =
    String(
      receivedEmail.text ||
        receivedEmail.text_body ||
        ""
    ).trim();

  /*
   * If plain text is unavailable,
   * use HTML as fallback.
   */

  if (!message) {
    message =
      String(
        receivedEmail.html ||
          ""
      ).trim();
  }

  if (!message) {
    return jsonResponse(
      {
        ok: false,
        error:
          "Received email has no readable content",
      },
      400
    );
  }

  /*
   * Remove Gmail/mail-client quoted history so only
   * the newly written reply is saved and forwarded.
   */

  const cleanedMessage =
    cleanInboundEmailReply(
      message
    );

  if (cleanedMessage) {
    message =
      cleanedMessage;
  }

  /*
   * Save the reply inside the support case.
   */

  const inboundSenderId =
    isAdminSender
      ? XOXO_ADMIN_USER_ID
      : supportCase.user_id;
  const inboundSenderType =
    isAdminSender ? "admin" : "user";

  const inserted =
    await insertInboundSupportMessage(
      supportCase,
      inboundSenderId,
      inboundSenderType,
      message,
      emailId,
      env
    );

  if (inserted.duplicate) {
    return jsonResponse({
      ok: true,
      received: true,
      verified: true,
      processing: false,
      duplicate: true,
      case_number: supportCase.case_number,
    });
  }

  if (!inserted.ok) {
    return jsonResponse(
      {
        ok: false,
        error: "Could not save support message",
        supabase_status: inserted.status,
        supabase_error: inserted.error,
      },
      500
    );
  }

  /*
   * Official support Gmail reply:
   * save as Admin, forward to the case owner,
   * and do not notify support Gmail again.
   */
  if (isAdminSender) {
    const recipient = String(authUser?.email || supportCase.guest_email || "").trim();

    if (!recipient) {
      console.error("Admin Gmail reply saved but user email was not found");
      return jsonResponse({
        ok: true,
        received: true,
        verified: true,
        processing: true,
        case_number: supportCase.case_number,
        message_saved: true,
        sender_type: "admin",
        user_email_sent: false,
      });
    }

    const adminReplySubject =
      `[##${caseNumber}##] - XOXO Avenue Support replied`;
    const adminReplyText = [
      `XOXO Avenue Support replied to your case #${caseNumber}:`,
      "",
      message,
      "",
      "Warmly,",
      "XOXO Avenue Support 💜",
    ].join("\n");

    const adminReplyHtml = `
<div style="font-family:Arial,Helvetica,sans-serif;line-height:1.6;color:#171717;max-width:600px;margin:0 auto;">
  <p>XOXO Avenue Support replied to your case <strong>#${escapeHtml(caseNumber)}</strong>:</p>
  <div style="white-space:pre-wrap;margin:20px 0;padding:16px;background:#f6f4ff;border-radius:12px;">${escapeHtml(message)}</div>
  <p>Warmly,<br><strong>XOXO Avenue Support 💜</strong></p>
</div>`;

    const userEmail = await sendResendEmail(env, {
      from: "XOXO Avenue Support <support@xoxoavenue.com>",
      to: [recipient],
      reply_to: `case-${caseNumber}@reply.xoxoavenue.com`,
      subject: adminReplySubject,
      text: adminReplyText,
      html: adminReplyHtml,
    });

    if (!userEmail.ok) {
      console.error("Admin Gmail reply saved but user email failed");
    }

    return jsonResponse({
      ok: true,
      received: true,
      verified: true,
      processing: true,
      case_number: supportCase.case_number,
      message_saved: true,
      sender_type: "admin",
      user_email_sent: userEmail.ok,
    });
  }

  /*
   * Send notification to official
   * XOXO Avenue Support Gmail.
   */

  const notificationSubject =
    `[##${caseNumber}##] - User replied to XOXO Avenue Support`;

  const notificationText =
    [
      `A user replied to support case #${caseNumber}.`,
      "",
      `From: ${sender}`,
      "",
      message,
      "",
      `Case: #${caseNumber}`,
    ].join("\n");

  const notificationHtml = `
<div style="font-family:Arial,Helvetica,sans-serif;line-height:1.6;color:#171717;max-width:650px;margin:0 auto;">
  <h2>XOXO Avenue Support</h2>

  <p>
    A user replied to support case
    <strong>#${escapeHtml(
      caseNumber
    )}</strong>.
  </p>

  <p>
    <strong>From:</strong>
    ${escapeHtml(sender)}
  </p>

  <div style="white-space:pre-wrap;margin:20px 0;padding:16px;background:#f6f4ff;border-radius:12px;">
${escapeHtml(message)}
  </div>

  <p>
    <strong>Case:</strong>
    #${escapeHtml(
      caseNumber
    )}
  </p>
</div>
`;

  const notification =
    await sendResendEmail(
      env,
      {
        from:
          "XOXO Avenue Support <support@xoxoavenue.com>",
        to: [
          "xoxoavenuesupport@gmail.com",
        ],
        reply_to:
          `case-${caseNumber}@reply.xoxoavenue.com`,
        subject:
          notificationSubject,
        text:
          notificationText,
        html:
          notificationHtml,
      }
    );

  if (!notification.ok) {
    console.error(
      "XOXO support notification email failed"
    );
  }

  /*
   * Respond successfully to Resend.
   */

  return jsonResponse({
    ok: true,
    received: true,
    verified: true,
    processing: true,
    case_number:
      supportCase.case_number,
    message_saved: true,
    support_notification_sent:
      notification.ok,
  });
}

/*
 * ==========================================
 * OUTGOING SUPPORT EMAIL
 * ==========================================
 */

async function handleSupportEmail(
  request,
  env
) {
  if (
    request.method !==
    "POST"
  ) {
    return jsonResponse(
      {
        ok: false,
        error:
          "Method not allowed",
      },
      405
    );
  }

  if (
    !env.RESEND_API_KEY ||
    !env.SUPABASE_SECRET_KEY
  ) {
    console.error(
      "XOXO support email secrets are missing"
    );

    return jsonResponse(
      {
        ok: false,
        error:
          "Server configuration error",
      },
      500
    );
  }

  const signedInUser =
    await getAuthenticatedUser(
      request
    );

  if (!signedInUser?.id) {
    return jsonResponse(
      {
        ok: false,
        error:
          "Unauthorized",
      },
      401
    );
  }

  let body;

  try {
    body =
      await request.json();
  } catch {
    return jsonResponse(
      {
        ok: false,
        error:
          "Invalid JSON",
      },
      400
    );
  }

  const caseId =
    String(
      body?.case_id ||
        ""
    ).trim();

  const emailType =
    String(
      body?.type ||
        "confirmation"
    ).trim();

  if (!caseId) {
    return jsonResponse(
      {
        ok: false,
        error:
          "Missing case_id",
      },
      400
    );
  }

  if (
    ![
      "confirmation",
      "admin_reply",
    ].includes(
      emailType
    )
  ) {
    return jsonResponse(
      {
        ok: false,
        error:
          "Unsupported email type",
      },
      400
    );
  }

  const supportCase =
    await getSupportCase(
      caseId,
      env
    );

  if (!supportCase) {
    return jsonResponse(
      {
        ok: false,
        error:
          "Support case not found",
      },
      404
    );
  }

  const XOXO_ADMIN_USER_ID =
    "d9ea1914-fdba-465c-9700-5e640ff48763";

  if (
    emailType ===
    "confirmation"
  ) {
    if (
      supportCase.user_id !==
      signedInUser.id
    ) {
      return jsonResponse(
        {
          ok: false,
          error:
            "Forbidden",
        },
        403
      );
    }
  }

  if (
    emailType ===
    "admin_reply"
  ) {
    if (
      signedInUser.id !==
      XOXO_ADMIN_USER_ID
    ) {
      return jsonResponse(
        {
          ok: false,
          error:
            "Forbidden",
        },
        403
      );
    }
  }

  const authUser = supportCase.user_id ? await getAuthUserById(supportCase.user_id, env) : null;
  const recipient = String(authUser?.email || supportCase.guest_email || "").trim();

  if (!recipient) {
    return jsonResponse(
      {
        ok: false,
        error:
          "User email not found",
      },
      404
    );
  }

  const caseNumber =
    String(
      supportCase.case_number
    );

  let subject;
  let textBody;
  let htmlBody;

  if (
    emailType ===
    "admin_reply"
  ) {
    const message =
      String(
        body?.message ||
          ""
      ).trim();

    if (!message) {
      return jsonResponse(
        {
          ok: false,
          error:
            "Missing message",
        },
        400
      );
    }

    if (
      message.length >
      5000
    ) {
      return jsonResponse(
        {
          ok: false,
          error:
            "Message is too long",
        },
        400
      );
    }

    subject =
      `[##${caseNumber}##] - XOXO Avenue Support replied`;

    textBody =
      [
        `XOXO Avenue Support replied to your case #${caseNumber}:`,
        "",
        message,
        "",
        "Warmly,",
        "XOXO Avenue Support 💜",
      ].join("\n");

    htmlBody = `
<div style="font-family:Arial,Helvetica,sans-serif;line-height:1.6;color:#171717;max-width:600px;margin:0 auto;">
  <p>
    XOXO Avenue Support replied to your case
    <strong>#${escapeHtml(
      caseNumber
    )}</strong>:
  </p>

  <div style="white-space:pre-wrap;margin:20px 0;padding:16px;background:#f6f4ff;border-radius:12px;">
${escapeHtml(message)}
  </div>

  <p>
    Warmly,<br>
    <strong>XOXO Avenue Support 💜</strong>
  </p>
</div>
`;
  } else {
    subject =
      `[##${caseNumber}##] - Message received!`;

    textBody =
      [
        "# This is an automated confirmation #",
        "",
        "Hey there,",
        "",
        "Thanks for reaching out! 🙂",
        "",
        `This is to confirm we received your message. Your support case number is #${caseNumber}.`,
        "",
        "We'll get back to you as soon as possible. You can reply directly to this email at any time to continue your conversation with XOXO Avenue Support. You can reply directly to this email at any time to continue your conversation with XOXO Avenue Support.",
        "",
        "Warmly,",
        "XOXO Avenue Support 💜",
      ].join("\n");

    htmlBody = `
<div style="font-family:Arial,Helvetica,sans-serif;line-height:1.6;color:#171717;max-width:600px;margin:0 auto;">
  <p style="font-weight:700;">
    # This is an automated confirmation #
  </p>

  <p>Hey there,</p>

  <p>Thanks for reaching out! 🙂</p>

  <p>
    This is to confirm we received your message.
    Your support case number is
    <strong>#${escapeHtml(
      caseNumber
    )}</strong>.
  </p>

  <p>
    We'll get back to you as soon as possible. You can reply directly to this email at any time to continue your conversation with XOXO Avenue Support.
  </p>

  <p>
    Warmly,<br>
    <strong>XOXO Avenue Support 💜</strong>
  </p>
</div>
`;
  }

  /*
   * IMPORTANT:
   * Each admin reply uses a case-specific
   * Reply-To address.
   */

  const result =
    await sendResendEmail(
      env,
      {
        from:
          "XOXO Avenue Support <support@xoxoavenue.com>",

        to: [
          recipient,
        ],

        reply_to:
          `case-${caseNumber}@reply.xoxoavenue.com`,

        subject,
        text:
          textBody,
        html:
          htmlBody,
      }
    );

  if (!result.ok) {
    return jsonResponse(
      {
        ok: false,
        error:
          "Email delivery failed",
      },
      502
    );
  }

  return jsonResponse({
    ok: true,
    case_number:
      supportCase.case_number,
  });
}

/*
 * ==========================================
 * PRESENCE LOCATION
 * ==========================================
 */

function xoxoRequestGeo(request) {
  const countryCode = String(
    request.cf?.country || request.headers.get("CF-IPCountry") || ""
  ).trim().toUpperCase();

  let countryName = "";

  if (/^[A-Z]{2}$/.test(countryCode)) {
    try {
      countryName =
        new Intl.DisplayNames(["en"], { type: "region" }).of(countryCode) || "";
    } catch (error) {
      console.error("XOXO country name lookup failed:", error);
    }
  }

  const ipAddress = String(
    request.headers.get("CF-Connecting-IP") || ""
  ).trim();

  return { countryCode, countryName, ipAddress };
}

async function handlePresenceLocation(request, env) {
  if (request.method !== "POST") {
    return jsonResponse({ ok: false, error: "Method not allowed" }, 405);
  }

  if (!env.SUPABASE_SECRET_KEY) {
    console.error("XOXO presence location: SUPABASE_SECRET_KEY is missing");
    return jsonResponse({ ok: false, error: "Server configuration error" }, 500);
  }

  const signedInUser = await getAuthenticatedUser(request);

  if (!signedInUser?.id) {
    return jsonResponse({ ok: false, error: "Unauthorized" }, 401);
  }

  const { countryCode, countryName, ipAddress } = xoxoRequestGeo(request);

  const payload = {
    user_id: signedInUser.id,
    last_active_at: new Date().toISOString(),
    country_code: countryCode || null,
    country_name: countryName || null,
    ip_address: ipAddress || null,
  };

  const response = await fetch(
    `${SUPABASE_URL}/rest/v1/user_presence?on_conflict=user_id`,
    {
      method: "POST",
      headers: {
        apikey: env.SUPABASE_SECRET_KEY,
        Authorization: `Bearer ${env.SUPABASE_SECRET_KEY}`,
        "Content-Type": "application/json",
        "Content-Profile": "public",
        "Accept-Profile": "public",
        Prefer: "resolution=merge-duplicates,return=minimal",
      },
      body: JSON.stringify(payload),
    }
  );

  if (!response.ok) {
    console.error(
      "XOXO presence location update failed:",
      response.status,
      await response.text()
    );

    return jsonResponse({ ok: false, error: "Presence update failed" }, 502);
  }

  return jsonResponse({
    ok: true,
    country_code: countryCode || null,
    country_name: countryName || null,
  });
}

/*
 * ==========================================
 * NEW PROFILE EMAIL NOTIFICATION
 * ==========================================
 */

async function handleNewProfileNotification(request, env) {
  if (request.method !== "POST") {
    return jsonResponse({ ok: false, error: "Method not allowed" }, 405);
  }

  if (!env.RESEND_API_KEY || !env.PROFILE_WEBHOOK_SECRET) {
    console.error("XOXO new profile notification secrets are missing");
    return jsonResponse({ ok: false, error: "Server configuration error" }, 500);
  }

  const providedSecret = String(
    request.headers.get("X-XOXO-Webhook-Secret") || ""
  ).trim();
  const expectedSecret = String(env.PROFILE_WEBHOOK_SECRET || "").trim();

  if (!providedSecret || providedSecret !== expectedSecret) {
    return jsonResponse({ ok: false, error: "Unauthorized" }, 401);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: "Invalid JSON" }, 400);
  }

  const record = body?.record || body?.new || {};
  const username = String(record?.username || "").trim();
  const userId = String(record?.user_id || record?.id || "").trim();

  if (!username) {
    return jsonResponse({ ok: true, ignored: true, reason: "Profile has no username" });
  }

  let memberEmail = "";
  if (userId && env.SUPABASE_SECRET_KEY) {
    const authUser = await getAuthUserById(userId, env);
    memberEmail = String(authUser?.email || "").trim();
  }

  const displayUsername = username.startsWith("@") ? username : `@${username}`;
  const subject = `🎉 New XOXO Avenue member: ${displayUsername}`;
  const textBody = [
    "A new member completed their XOXO Avenue profile.",
    "",
    `Username: ${displayUsername}`,
    memberEmail ? `Email: ${memberEmail}` : "Email: Not available",
    "",
    "XOXO Avenue 💜",
  ].join("\n");

  const htmlBody = `
<div style="font-family:Arial,Helvetica,sans-serif;line-height:1.6;color:#171717;max-width:600px;margin:0 auto;">
  <h2>🎉 New XOXO Avenue member</h2>
  <p>A new member completed their XOXO Avenue profile.</p>
  <p><strong>Username:</strong> ${escapeHtml(displayUsername)}</p>
  <p><strong>Email:</strong> ${escapeHtml(memberEmail || "Not available")}</p>
  <p>XOXO Avenue 💜</p>
</div>`;

  const result = await sendResendEmail(env, {
    from: "XOXO Avenue Support <support@xoxoavenue.com>",
    to: ["xoxoavenuesupport@gmail.com"],
    subject,
    text: textBody,
    html: htmlBody,
  });

  if (!result.ok) {
    return jsonResponse({ ok: false, error: "Email delivery failed" }, 502);
  }

  return jsonResponse({ ok: true, notification_sent: true });
}


/*
 * ==========================================
 * INCOMPLETE PROFILE REMINDER
 * ==========================================
 */

async function handleProfileReminders(env) {
  if (!env.RESEND_API_KEY || !env.SUPABASE_SECRET_KEY) {
    console.error("XOXO profile reminder secrets are missing");
    return { ok: false, error: "Server configuration error" };
  }

  const pendingResponse = await fetch(
    `${SUPABASE_URL}/rest/v1/rpc/get_pending_profile_reminders`,
    {
      method: "POST",
      headers: {
        apikey: env.SUPABASE_SECRET_KEY,
        Authorization: `Bearer ${env.SUPABASE_SECRET_KEY}`,
        "Content-Type": "application/json",
        "Accept-Profile": "public",
        "Content-Profile": "public",
      },
      body: "{}",
    }
  );

  if (!pendingResponse.ok) {
    console.error(
      "XOXO pending profile reminders lookup failed:",
      pendingResponse.status,
      await pendingResponse.text()
    );
    return { ok: false, error: "Reminder lookup failed" };
  }

  const pending = await pendingResponse.json();

  if (!Array.isArray(pending) || !pending.length) {
    return { ok: true, checked: 0, sent: 0 };
  }

  let sent = 0;

  for (const member of pending) {
    const userId = String(member?.user_id || "").trim();
    const recipient = String(member?.email || "").trim();

    if (!userId || !recipient) continue;

    const subject =
      "Complete your XOXO Avenue profile 💜 | Completa tu perfil";

    const textBody = [
      "Hi! 👋",
      "",
      "Your XOXO Avenue account is ready, but your profile is still waiting for you.",
      "",
      "Complete your profile so you can start discovering people and communities on XOXO Avenue.",
      "",
      "💜 Complete My Profile:",
      "https://xoxoavenue.com/",
      "",
      "See you there!",
      "XOXO Avenue 💜",
      "",
      "----------------------------------------",
      "",
      "¡Hola! 👋",
      "",
      "Tu cuenta de XOXO Avenue está lista, pero todavía falta completar tu perfil.",
      "",
      "Completa tu perfil para que puedas comenzar a descubrir personas y comunidades en XOXO Avenue.",
      "",
      "💜 Completar mi perfil:",
      "https://xoxoavenue.com/",
      "",
      "¡Nos vemos allí!",
      "XOXO Avenue 💜",
    ].join("\n");

    const htmlBody = `
<div style="font-family:Arial,Helvetica,sans-serif;line-height:1.6;color:#171717;max-width:600px;margin:0 auto;">
  <div style="padding:24px;border:1px solid #ece8ff;border-radius:18px;">
    <h2 style="margin-top:0;">Hi! 👋</h2>
    <p>Your XOXO Avenue account is ready, but your profile is still waiting for you.</p>
    <p>Complete your profile so you can start discovering people and communities on XOXO Avenue.</p>
    <p style="margin:24px 0;">
      <a href="https://xoxoavenue.com/" style="display:inline-block;padding:12px 18px;border-radius:12px;background:#6c5ce7;color:#ffffff;text-decoration:none;font-weight:700;">💜 Complete My Profile</a>
    </p>
    <p>See you there!<br><strong>XOXO Avenue 💜</strong></p>

    <hr style="border:0;border-top:1px solid #ece8ff;margin:30px 0;">

    <h2>¡Hola! 👋</h2>
    <p>Tu cuenta de XOXO Avenue está lista, pero todavía falta completar tu perfil.</p>
    <p>Completa tu perfil para que puedas comenzar a descubrir personas y comunidades en XOXO Avenue.</p>
    <p style="margin:24px 0;">
      <a href="https://xoxoavenue.com/" style="display:inline-block;padding:12px 18px;border-radius:12px;background:#6c5ce7;color:#ffffff;text-decoration:none;font-weight:700;">💜 Completar mi perfil</a>
    </p>
    <p>¡Nos vemos allí!<br><strong>XOXO Avenue 💜</strong></p>
  </div>
</div>`;

    // Reserve this user's one-time reminder atomically before contacting Resend.
    // Both automatic and manual reminders must use this same Supabase RPC.
    const claimResponse = await fetch(
      `${SUPABASE_URL}/rest/v1/rpc/claim_profile_reminder`,
      {
        method: "POST",
        headers: {
          apikey: env.SUPABASE_SECRET_KEY,
          Authorization: `Bearer ${env.SUPABASE_SECRET_KEY}`,
          "Content-Type": "application/json",
          "Accept-Profile": "public",
          "Content-Profile": "public",
        },
        body: JSON.stringify({ p_user_id: userId, p_source: "automatic" }),
      }
    );
    if (!claimResponse.ok) {
      console.error("XOXO reminder claim failed:", userId, claimResponse.status);
      continue; // Never send if the reservation could not be verified.
    }
    const claimed = await claimResponse.json();
    if (claimed !== true) continue; // Already reserved or sent.

    const emailResult = await sendResendEmail(env, {
      from: "XOXO Avenue <support@xoxoavenue.com>",
      to: [recipient],
      subject,
      text: textBody,
      html: htmlBody,
    });

    if (!emailResult.ok) {
      console.error("XOXO profile reminder email failed for user:", userId);
      continue;
    }

    const markResponse = await fetch(
      `${SUPABASE_URL}/rest/v1/profile_reminder_emails?on_conflict=user_id`,
      {
        method: "POST",
        headers: {
          apikey: env.SUPABASE_SECRET_KEY,
          Authorization: `Bearer ${env.SUPABASE_SECRET_KEY}`,
          "Content-Type": "application/json",
          "Content-Profile": "public",
          "Accept-Profile": "public",
          Prefer: "resolution=ignore-duplicates,return=minimal",
        },
        body: JSON.stringify({
          user_id: userId,
          sent_at: new Date().toISOString(),
        }),
      }
    );

    if (!markResponse.ok) {
      console.error(
        "XOXO profile reminder sent but could not be recorded:",
        userId,
        markResponse.status,
        await markResponse.text()
      );
      continue;
    }

    sent += 1;
  }

  return { ok: true, checked: pending.length, sent };
}


/*
 * ==========================================
 * DELETE ACCOUNT
 * ==========================================
 */

const XOXO_DELETE_CODE_TTL_MINUTES = 10;
const XOXO_DELETE_CODE_COOLDOWN_SECONDS = 90;

function xoxoServiceHeaders(env, extra = {}) {
  return {
    apikey: env.SUPABASE_SECRET_KEY,
    Authorization: `Bearer ${env.SUPABASE_SECRET_KEY}`,
    "Content-Type": "application/json",
    "Accept-Profile": "public",
    "Content-Profile": "public",
    ...extra,
  };
}

async function xoxoDeletionCodeHash(userId, code, env) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(env.SUPABASE_SECRET_KEY),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const digest = new Uint8Array(await crypto.subtle.sign(
    "HMAC", key, new TextEncoder().encode(`xoxo-delete-v1:${userId}:${code}`)
  ));
  return Array.from(digest, byte => byte.toString(16).padStart(2, "0")).join("");
}

async function xoxoDeletionRpc(env, name, body) {
  const response = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${name}`, {
    method: "POST",
    headers: xoxoServiceHeaders(env),
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    console.error(`XOXO deletion RPC ${name} failed:`, response.status, await response.text());
    return { ok: false, value: null };
  }
  return { ok: true, value: await response.json() };
}

async function handleRequestDeletionCode(request, env) {
  if (request.method !== "POST") return jsonResponse({ok:false,error:"Method not allowed"},405);
  if (!env.SUPABASE_SECRET_KEY || !env.RESEND_API_KEY) return jsonResponse({ok:false,error:"Server configuration error"},500);
  const user = await getAuthenticatedUser(request);
  if (!user?.id) return jsonResponse({ok:false,error:"Unauthorized"},401);
  if (!user.email || !user.email_confirmed_at) return jsonResponse({ok:false,error:"Confirm your email before requesting account deletion"},403);

  const query = new URLSearchParams({user_id:`eq.${user.id}`,select:"created_at"});
  const priorResponse = await fetch(`${SUPABASE_URL}/rest/v1/xoxo_account_deletion_codes?${query}`, {
    headers: xoxoServiceHeaders(env),
  });
  if (!priorResponse.ok) return jsonResponse({ok:false,error:"Could not check verification status"},502);
  const priorRows = await priorResponse.json();
  const lastRequest = Date.parse(priorRows?.[0]?.created_at || "");
  if (Number.isFinite(lastRequest) && Date.now() - lastRequest < XOXO_DELETE_CODE_COOLDOWN_SECONDS * 1000) {
    return jsonResponse({ok:false,error:"Please wait before requesting another code",retry_after_seconds:Math.ceil((XOXO_DELETE_CODE_COOLDOWN_SECONDS*1000-(Date.now()-lastRequest))/1000)},429);
  }

  const bytes = new Uint32Array(1);
  crypto.getRandomValues(bytes);
  const code = String(bytes[0] % 1000000).padStart(6,"0");
  const codeHash = await xoxoDeletionCodeHash(user.id,code,env);
  const now = new Date();
  const expiresAt = new Date(now.getTime()+XOXO_DELETE_CODE_TTL_MINUTES*60000);
  const store = await fetch(`${SUPABASE_URL}/rest/v1/xoxo_account_deletion_codes?on_conflict=user_id`, {
    method:"POST",
    headers:xoxoServiceHeaders(env,{Prefer:"resolution=merge-duplicates,return=minimal"}),
    body:JSON.stringify({user_id:user.id,code_hash:codeHash,expires_at:expiresAt.toISOString(),attempts:0,verified_at:null,created_at:now.toISOString()}),
  });
  if (!store.ok) {
    console.error("XOXO deletion code storage failed:",store.status,await store.text());
    return jsonResponse({ok:false,error:"Could not prepare verification code"},502);
  }

  const subject="Confirm account deletion | Confirma la eliminación de tu cuenta 💜";
  const plain=[
    "XOXO Avenue account deletion verification", "", `Your verification code is: ${code}`,
    "It expires in 10 minutes. If you did not request this, ignore this email.",
    "", "XOXO Avenue 💜", "", "------------------------------", "",
    "Verificación para eliminar tu cuenta de XOXO Avenue", "", `Tu código de verificación es: ${code}`,
    "Caduca en 10 minutos. Si no solicitaste esto, ignora este correo.","", "XOXO Avenue 💜"
  ].join("\n");
  const html=`<div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;color:#20202a;line-height:1.6;padding:24px;border:1px solid #eee7ff;border-radius:16px"><h2>Confirm account deletion 💜</h2><p>Use this code to confirm your request to permanently delete your XOXO Avenue account:</p><p style="font-size:34px;letter-spacing:7px;font-weight:700;text-align:center;color:#6c5ce7">${code}</p><p>This code expires in 10 minutes. If you did not request this, ignore this email.</p><hr style="border:0;border-top:1px solid #eee7ff;margin:28px 0"><h2>Confirma la eliminación de tu cuenta 💜</h2><p>Utiliza este código para confirmar tu solicitud de eliminar permanentemente tu cuenta de XOXO Avenue:</p><p style="font-size:34px;letter-spacing:7px;font-weight:700;text-align:center;color:#6c5ce7">${code}</p><p>El código caduca en 10 minutos. Si no solicitaste esto, ignora este correo.</p><p><strong>XOXO Avenue 💜</strong></p></div>`;
  const sent=await sendResendEmail(env,{from:"XOXO Avenue <support@xoxoavenue.com>",to:[user.email],subject,text:plain,html});
  if (!sent.ok) return jsonResponse({ok:false,error:"Could not send verification email. Please try again later"},502);
  return jsonResponse({ok:true,code_sent:true,expires_in_seconds:600});
}

async function handleVerifyDeletionCode(request,env) {
  if (request.method!=="POST") return jsonResponse({ok:false,error:"Method not allowed"},405);
  if (!env.SUPABASE_SECRET_KEY) return jsonResponse({ok:false,error:"Server configuration error"},500);
  const user=await getAuthenticatedUser(request);
  if (!user?.id) return jsonResponse({ok:false,error:"Unauthorized"},401);
  let payload;
  try { payload=await request.json(); } catch {return jsonResponse({ok:false,error:"Invalid JSON"},400);}
  const code=String(payload?.code||"").trim();
  if (!/^\d{6}$/.test(code)) return jsonResponse({ok:false,error:"Enter the 6-digit code"},400);
  const hash=await xoxoDeletionCodeHash(user.id,code,env);
  const verified=await xoxoDeletionRpc(env,"xoxo_verify_account_deletion_code",{p_user_id:user.id,p_code_hash:hash});
  if (!verified.ok) return jsonResponse({ok:false,error:"Verification unavailable"},502);
  if (verified.value!==true) return jsonResponse({ok:false,error:"Incorrect, expired or already used code"},400);
  return jsonResponse({ok:true,verified:true});
}

async function xoxoArchiveOwnedDmMedia(userId, env) {
  const headers = xoxoServiceHeaders(env);
  const listObjects = async (prefix) => {
    const response = await fetch(`${SUPABASE_URL}/storage/v1/object/list/dm-media`, {
      method: "POST",
      headers,
      body: JSON.stringify({ prefix, limit: 1000, offset: 0, sortBy: { column: "name", order: "asc" } }),
    });
    if (!response.ok) throw new Error(`Storage list failed (${response.status})`);
    const rows = await response.json();
    return Array.isArray(rows) ? rows.filter(row => row && row.name && row.metadata) : [];
  };
  const sourcePrefix = userId;
  const archivePrefix = `__deleted_accounts/${userId}`;
  const [sourceRows, archivedRows] = await Promise.all([
    listObjects(sourcePrefix),
    listObjects(archivePrefix),
  ]);
  const sourceByName = new Map(sourceRows.map(row => [String(row.name).split("/").pop(), row]));
  const archivedByName = new Map(archivedRows.map(row => [String(row.name).split("/").pop(), row]));
  const fileNames = new Set([...sourceByName.keys(), ...archivedByName.keys()]);
  let archivedCount = 0;
  for (const fileName of fileNames) {
    if (!fileName || fileName === "." || fileName === "..") continue;
    const originalPath = `${sourcePrefix}/${fileName}`;
    const archivedPath = `${archivePrefix}/${fileName}`;
    const sourceRow = sourceByName.get(fileName);
    const archivedRow = archivedByName.get(fileName);
    if (!archivedRow && sourceRow) {
      const moveResponse = await fetch(`${SUPABASE_URL}/storage/v1/object/move`, {
        method: "POST",
        headers,
        body: JSON.stringify({ bucketId: "dm-media", sourceKey: originalPath, destinationKey: archivedPath }),
      });
      if (!moveResponse.ok) {
        const detail = await moveResponse.text();
        console.error("XOXO DM media archive move failed:", moveResponse.status, detail);
        throw new Error("Could not safely archive all message attachments");
      }
    }
    const metadata = sourceRow?.metadata || archivedRow?.metadata || {};
    const record = await xoxoDeletionRpc(env, "xoxo_record_deleted_account_media", {
      p_user_id: userId,
      p_original_path: originalPath,
      p_archived_path: archivedPath,
      p_mime_type: metadata.mimetype || metadata.contentType || null,
      p_file_size: Number(metadata.size || 0) || null,
    });
    if (!record.ok) throw new Error("Could not register archived message attachment");
    archivedCount++;
  }
  return { archivedCount };
}

async function handleDeleteAccount(request, env) {
  if (request.method !== "POST") return jsonResponse({ok:false,error:"Method not allowed"},405);
  if (!env.SUPABASE_SECRET_KEY || !env.RESEND_API_KEY) return jsonResponse({ok:false,error:"Server configuration error"},500);
  const signedInUser=await getAuthenticatedUser(request);
  if (!signedInUser?.id) return jsonResponse({ok:false,error:"Unauthorized"},401);
  const userId=String(signedInUser.id).trim();
  const recipient=String(signedInUser.email||"").trim();

  // Fail closed: a verified, unexpired code is mandatory; consume once.
  const claim=await xoxoDeletionRpc(env,"xoxo_consume_account_deletion_code",{p_user_id:userId});
  if (!claim.ok) return jsonResponse({ok:false,error:"Could not validate email verification"},502);
  if (claim.value!==true) return jsonResponse({ok:false,error:"Verify the email code before deleting your account"},403);

  // Preserve original DM media in the same private bucket before deleting the Auth owner.
  // Storage moves performed with the service key create ownerless archive objects.
  try {
    await xoxoArchiveOwnedDmMedia(userId, env);
  } catch (error) {
    console.error("XOXO account deletion stopped to protect DM media:", error);
    return jsonResponse({ok:false,error:"Message attachments could not be safely archived. Your account has not been deleted; please try again later."},500);
  }

  const cleanupResponse=await fetch(`${SUPABASE_URL}/rest/v1/rpc/xoxo_delete_account_data`,{
    method:"POST",headers:xoxoServiceHeaders(env),body:JSON.stringify({p_user_id:userId})
  });
  if (!cleanupResponse.ok) {
    const cleanupError=await cleanupResponse.text();
    console.error("XOXO delete account cleanup failed:",cleanupResponse.status,cleanupError);
    const adminProtected=cleanupError.includes("Administrator accounts cannot be deleted here");
    return jsonResponse({ok:false,error:adminProtected?"Administrator accounts cannot be deleted here":"Account data cleanup failed"},adminProtected?403:500);
  }
  const deleteAuthResponse=await fetch(`${SUPABASE_URL}/auth/v1/admin/users/${encodeURIComponent(userId)}`,{
    method:"DELETE",headers:{apikey:env.SUPABASE_SECRET_KEY,Authorization:`Bearer ${env.SUPABASE_SECRET_KEY}`}
  });
  if (!deleteAuthResponse.ok) {
    console.error("XOXO Auth user deletion failed:",deleteAuthResponse.status,await deleteAuthResponse.text());
    return jsonResponse({ok:false,error:"Account deletion failed"},500);
  }
  let farewellEmailSent=false;
  if (recipient) {
    const subject="Your XOXO Avenue account has been deleted 💜 | Tu cuenta ha sido eliminada";
    const textBody=["Hi!","","Your XOXO Avenue account has been successfully deleted.","Thank you for being part of our community.","If you ever decide to come back, you'll always be welcome at XOXO Avenue. 💜","","Take care,","XOXO Avenue 💜","","----------------------------------------","","¡Hola!","","Tu cuenta de XOXO Avenue ha sido eliminada correctamente.","Gracias por haber formado parte de nuestra comunidad.","Si algún día decides regresar, siempre serás bienvenido/a a XOXO Avenue. 💜","","Cuídate,","XOXO Avenue 💜"].join("\n");
    const htmlBody=`<div style="font-family:Arial,Helvetica,sans-serif;line-height:1.6;color:#171717;max-width:600px;margin:0 auto;"><div style="padding:24px;border:1px solid #ece8ff;border-radius:18px;"><h2>Your XOXO Avenue account has been deleted 💜</h2><p>Your XOXO Avenue account has been successfully deleted.</p><p>Thank you for being part of our community.</p><p>If you ever decide to come back, you'll always be welcome at XOXO Avenue. 💜</p><p>Take care,<br><strong>XOXO Avenue 💜</strong></p><hr style="border:0;border-top:1px solid #ece8ff;margin:30px 0;"><h2>Tu cuenta de XOXO Avenue ha sido eliminada 💜</h2><p>Tu cuenta de XOXO Avenue ha sido eliminada correctamente.</p><p>Gracias por haber formado parte de nuestra comunidad.</p><p>Si algún día decides regresar, siempre serás bienvenido/a a XOXO Avenue. 💜</p><p>Cuídate,<br><strong>XOXO Avenue 💜</strong></p></div></div>`;
    const emailResult=await sendResendEmail(env,{from:"XOXO Avenue <support@xoxoavenue.com>",to:[recipient],subject,text:textBody,html:htmlBody});
    farewellEmailSent=emailResult.ok;
  }
  return jsonResponse({ok:true,deleted:true,farewell_email_sent:farewellEmailSent});
}


/*
 * ==========================================
 * ACTIVITY EMAILS - ALL VERIFIED USERS
 * ==========================================
 * Sending stays OFF until presence heartbeats have been deployed
 * and XOXO_ACTIVITY_EMAILS_ENABLED is explicitly set to "true".
 */
const XOXO_ACTIVITY_COOLDOWN_MS = 30 * 60 * 1000;
const XOXO_OFFLINE_AFTER_MS = 3 * 60 * 1000;
const XOXO_ACTIVITY_BATCH_SIZE = 30;

async function xoxoRestGet(env, table, query) {
  const r = await fetch(`${SUPABASE_URL}/rest/v1/${table}?${query}`, {
    headers: xoxoServiceHeaders(env),
  });
  if (!r.ok) throw new Error(`${table} lookup failed: ${r.status} ${await r.text()}`);
  return r.json();
}

async function xoxoMarkActivityDone(env, id, emailSent = false) {
  const r = await fetch(`${SUPABASE_URL}/rest/v1/xoxo_email_notification_queue?id=eq.${encodeURIComponent(id)}&processed_at=is.null`, {
    method: 'PATCH',
    headers: xoxoServiceHeaders(env, {Prefer: 'return=minimal'}),
    body: JSON.stringify(emailSent ? {processed_at: new Date().toISOString(), sent_at: new Date().toISOString()} : {processed_at: new Date().toISOString()}),
  });
  if (!r.ok) throw new Error(`Notification mark failed: ${r.status}`);
}


/*
 * USERNAME PASSWORD LOGIN
 * Resolve a username to its Auth email only inside the Worker.
 * The email is never returned by this endpoint.
 */
async function handleUsernameLogin(request, env) {
  if (request.method !== "POST") return jsonResponse({ ok: false, error: "Method not allowed" }, 405);
  if (!env.SUPABASE_SECRET_KEY) return jsonResponse({ ok: false, error: "Authentication unavailable" }, 503);

  let body;
  try {
    const length = Number(request.headers.get("content-length") || 0);
    if (length > 4096) return jsonResponse({ ok: false, error: "Invalid request" }, 400);
    body = await request.json();
  } catch (_) {
    return jsonResponse({ ok: false, error: "Invalid request" }, 400);
  }

  const username = String(body && body.username || "").trim().replace(/^@+/, "");
  const password = body && typeof body.password === "string" ? body.password : "";
  if (!/^[A-Za-z0-9][A-Za-z0-9._-]{0,29}$/.test(username) || !password || password.length > 256) {
    return jsonResponse({ ok: false, error: "Invalid username or password" }, 401);
  }

  const secret = env.SUPABASE_SECRET_KEY;
  let lookup;
  try {
    lookup = await fetch(SUPABASE_URL + "/rest/v1/rpc/get_auth_user_id_by_username", {
      method: "POST",
      headers: {
        apikey: secret,
        Authorization: "Bearer " + secret,
        "Content-Type": "application/json",
        Accept: "application/json",
        "Accept-Profile": "public",
        "Content-Profile": "public"
      },
      body: JSON.stringify({ target_username: username })
    });
  } catch (error) {
    console.error("XOXO username lookup request failed:", error);
    return jsonResponse({ ok: false, error: "Authentication unavailable" }, 502);
  }

  if (!lookup.ok) {
    console.error("XOXO private username lookup failed:", lookup.status, await lookup.text());
    return jsonResponse({ ok: false, error: "Authentication unavailable" }, 502);
  }

  const matches = await lookup.json();
  if (!Array.isArray(matches) || matches.length !== 1 || !matches[0] || !matches[0].user_id) {
    return jsonResponse({ ok: false, error: "Invalid username or password" }, 401);
  }

  const authUser = await getAuthUserById(String(matches[0].user_id), env);
  const email = String(authUser && authUser.email || "").trim();
  if (!email) return jsonResponse({ ok: false, error: "Invalid username or password" }, 401);

  let authResponse;
  try {
    authResponse = await fetch(SUPABASE_URL + "/auth/v1/token?grant_type=password", {
      method: "POST",
      headers: { apikey: SUPABASE_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ email: email, password: password })
    });
  } catch (error) {
    console.error("XOXO username password authentication request failed:", error);
    return jsonResponse({ ok: false, error: "Authentication unavailable" }, 502);
  }

  if (!authResponse.ok) {
    const detail = await authResponse.text();
    console.warn("XOXO username password authentication rejected:", authResponse.status, detail.slice(0, 180));
    return jsonResponse({ ok: false, error: "Invalid username or password" }, 401);
  }

  const session = await authResponse.json();
  if (!session || !session.access_token || !session.refresh_token) {
    return jsonResponse({ ok: false, error: "Authentication unavailable" }, 502);
  }

  return jsonResponse({
    ok: true,
    access_token: session.access_token,
    refresh_token: session.refresh_token
  });
}

async function handleActivityPresenceHeartbeat(request, env) {
  if (request.method !== 'POST') return jsonResponse({ok:false,error:'Method not allowed'},405);
  if (!env.SUPABASE_SECRET_KEY) return jsonResponse({ok:false,error:'Server configuration error'},500);
  if (!/^Bearer\s+\S/i.test(request.headers.get('Authorization') || '')) return handleGuestPresenceHeartbeat(request, env);
  const user = await getAuthenticatedUser(request);
  if (!user?.id) return jsonResponse({ok:false,error:'Unauthorized'},401);
  const r = await fetch(`${SUPABASE_URL}/rest/v1/user_presence?on_conflict=user_id`, {
    method:'POST',
    headers:xoxoServiceHeaders(env, {Prefer:'resolution=merge-duplicates,return=minimal'}),
    body:JSON.stringify({user_id:user.id,last_active_at:new Date().toISOString()}),
  });
  if (!r.ok) {
    console.error('XOXO activity heartbeat failed',r.status,await r.text());
    return jsonResponse({ok:false,error:'Presence update failed'},502);
  }
  return jsonResponse({ok:true});
}

const XOXO_GUEST_UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const XOXO_GUEST_BOT_RE = /bot\b|crawl|spider|slurp|facebookexternalhit|embedly|headless|lighthouse|pingdom|uptime|monitor|curl\/|wget|python-requests|httpclient|axios|node-fetch|go-http-client|java\//i;

function xoxoIsSameSiteRequest(request) {
  const source = request.headers.get('Origin') || request.headers.get('Referer') || '';
  if (source) {
    try {
      return new URL(source).host === new URL(request.url).host;
    } catch {
      return false;
    }
  }
  return request.headers.get('Sec-Fetch-Site') === 'same-origin';
}

async function xoxoReadSmallBody(request, maxBytes) {
  const declared = Number(request.headers.get('Content-Length') || 0);
  if (declared > maxBytes) return null;
  if (!request.body) return '';
  const reader = request.body.getReader();
  const chunks = [];
  let total = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > maxBytes) {
        await reader.cancel();
        return null;
      }
      chunks.push(value);
    }
  } catch {
    return null;
  }
  const merged = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder().decode(merged);
}

// Visitors without an account: records first/last activity, IP and approximate country (from Cloudflare).
// Never returns the IP, country or visitor id to the browser.
async function handleGuestPresenceHeartbeat(request, env) {
  if (!xoxoIsSameSiteRequest(request)) return jsonResponse({ok:false,error:'Forbidden'},403);
  const raw = await xoxoReadSmallBody(request, 512);
  if (raw === null) return jsonResponse({ok:false,error:'Payload too large'},413);
  let body;
  try {
    body = JSON.parse(raw || '{}');
  } catch {
    return jsonResponse({ok:false,error:'Invalid JSON'},400);
  }
  const sessionKey = String(body?.session_key || '').trim();
  if (!XOXO_GUEST_UUID_RE.test(sessionKey)) return jsonResponse({ok:false,error:'Invalid session'},400);
  const rawVisitor = String(body?.visitor_id || '').trim();
  const visitorId = XOXO_GUEST_UUID_RE.test(rawVisitor) ? rawVisitor : null;
  const userAgent = request.headers.get('User-Agent') || '';
  if (!userAgent || XOXO_GUEST_BOT_RE.test(userAgent)) return jsonResponse({ok:true});
  const geo = xoxoRequestGeo(request);
  const knownCountry = /^[A-Z]{2}$/.test(geo.countryCode) && geo.countryCode !== 'XX';
  const r = await fetch(`${SUPABASE_URL}/rest/v1/rpc/record_xoxo_guest_presence`, {
    method:'POST',
    headers:xoxoServiceHeaders(env),
    body:JSON.stringify({
      p_session_key:sessionKey,
      p_visitor_id:visitorId,
      p_ip:geo.ipAddress || null,
      p_country_code:knownCountry ? geo.countryCode : null,
      p_country_name:knownCountry ? (geo.countryName || null) : null,
    }),
  });
  if (!r.ok) {
    console.error('XOXO guest heartbeat failed',r.status,await r.text());
    return jsonResponse({ok:false,error:'Presence update failed'},502);
  }
  return jsonResponse({ok:true});
}

function xoxoActivityEmailCopy(type) {
  const copy = {
    message: ['💬 New message on XOXO Avenue', 'You have a new private message.', 'Tienes un nuevo mensaje privado.'],
    like: ['❤️ New like on XOXO Avenue', 'Someone liked your post.', 'Alguien dio Me gusta a tu publicación.'],
    comment: ['💭 New comment on XOXO Avenue', 'Someone commented on your post.', 'Alguien comentó tu publicación.'],
    follow: ['👥 New follower on XOXO Avenue', 'Someone started following you.', 'Alguien comenzó a seguirte.'],
  };
  return copy[type] || null;
}

async function xoxoAuditEmailPresence(env, item, decision, reason, lastActiveAt = null) {
  // Best effort only: audit failures must never affect email processing.
  try {
    const r = await fetch(`${SUPABASE_URL}/rest/v1/xoxo_email_presence_audit`, {
      method: 'POST',
      headers: xoxoServiceHeaders(env, {Prefer:'return=minimal'}),
      body: JSON.stringify({
        notification_id:item.id,
        notification_type:item.notification_type || 'unknown',
        last_active_at:lastActiveAt,
        decision,
        reason,
      }),
    });
    if (!r.ok) console.error('XOXO presence audit failed',r.status);
  } catch (err) {
    console.error('XOXO presence audit unavailable',String(err));
  }
}

async function handleActivityEmailQueue(env) {
  // Explicit opt-in at deployment level. No emails until heartbeat support
  // is installed on the site and this flag is enabled intentionally.
  if (env.XOXO_ACTIVITY_EMAILS_ENABLED !== 'true') return {ok:true,disabled:true};
  if (!env.SUPABASE_SECRET_KEY || !env.RESEND_API_KEY) return {ok:false,error:'Missing configuration'};

  const rows = await xoxoRestGet(env,'xoxo_email_notification_queue',
    `select=id,recipient_id,actor_id,notification_type,created_at&processed_at=is.null&order=created_at.asc&limit=${XOXO_ACTIVITY_BATCH_SIZE}`);
  let sent=0, skipped=0;
  for (const item of rows) {
    try {
      const typeCopy = xoxoActivityEmailCopy(item.notification_type);
      if (!typeCopy || !item.recipient_id) {
        await xoxoAuditEmailPresence(env,item,'skip','unsupported_type_or_recipient');
        await xoxoMarkActivityDone(env,item.id); skipped++; continue;
      }
      const userId = encodeURIComponent(item.recipient_id);
      const [prefs,presence,recent] = await Promise.all([
        xoxoRestGet(env,'xoxo_email_notification_preferences',`select=email_enabled&user_id=eq.${userId}&limit=1`),
        xoxoRestGet(env,'user_presence',`select=last_active_at&user_id=eq.${userId}&limit=1`),
        xoxoRestGet(env,'xoxo_email_notification_queue',`select=id&recipient_id=eq.${userId}&notification_type=eq.${encodeURIComponent(item.notification_type)}&sent_at=gte.${encodeURIComponent(new Date(Date.now()-XOXO_ACTIVITY_COOLDOWN_MS).toISOString())}&limit=1`),
      ]);
      if (prefs[0]?.email_enabled === false || recent.length) {
        await xoxoAuditEmailPresence(env,item,'skip',prefs[0]?.email_enabled === false ? 'email_preference_disabled' : 'cooldown_30_minutes',presence[0]?.last_active_at || null);
        await xoxoMarkActivityDone(env,item.id); skipped++; continue;
      }
      // Fail closed when presence is missing or invalid. Never guess offline.
      const lastActive=Date.parse(presence[0]?.last_active_at || '');
      if (!Number.isFinite(lastActive)) {
        // Leave queued for later; do not send until a heartbeat exists.
        await xoxoAuditEmailPresence(env,item,'wait','missing_or_invalid_presence');
        continue;
      }
      if (Date.now()-lastActive < XOXO_OFFLINE_AFTER_MS) {
        // Keep the notification pending while the recipient is online.
        // A later scheduled run can send it after the offline threshold.
        await xoxoAuditEmailPresence(env,item,'wait','recipient_online',presence[0]?.last_active_at || null);
        continue;
      }
      const authUser = await getAuthUserById(item.recipient_id,env);
      if (!authUser?.email || !authUser.email_confirmed_at) {
        await xoxoAuditEmailPresence(env,item,'skip','email_missing_or_unverified',presence[0]?.last_active_at || null);
        await xoxoMarkActivityDone(env,item.id); skipped++; continue;
      }
      const [subject,en,es]=typeCopy;
      const textBody=`${en}\n\n${es}\n\nOpen XOXO Avenue / Abrir XOXO Avenue:\nhttps://xoxoavenue.com/\n\nXOXO Avenue 💜`;
      const htmlBody=`<div style="font-family:Arial,sans-serif;line-height:1.6;max-width:560px;margin:auto"><h2>${escapeHtml(subject)}</h2><p>${escapeHtml(en)}</p><p>${escapeHtml(es)}</p><p><a href="https://xoxoavenue.com/">Open XOXO Avenue / Abrir XOXO Avenue</a></p><p>XOXO Avenue 💜</p></div>`;
      const result=await sendResendEmail(env,{
        from:'XOXO Avenue <support@xoxoavenue.com>',to:[authUser.email],subject,text:textBody,html:htmlBody,
      });
      if (!result.ok) {
        console.error('XOXO activity email send failed',item.id);
        await xoxoAuditEmailPresence(env,item,'error','email_provider_failed',presence[0]?.last_active_at || null);
        continue;
      }
      await xoxoMarkActivityDone(env,item.id,true);
      await xoxoAuditEmailPresence(env,item,'send','email_sent_after_offline_check',presence[0]?.last_active_at || null);
      sent++;
    } catch (err) {
      console.error('XOXO activity email processing failed',item.id,String(err));
    }
  }
  return {ok:true,checked:rows.length,sent,skipped};
}


/*
 * ==========================================
 * ADMIN EMAIL CENTER - VERIFIED RECIPIENTS
 * Read-only. No email sending.
 * ==========================================
 */
async function handleAdminEmailRecipients(request, env) {
  if (request.method !== "GET") {
    return jsonResponse({ ok: false, error: "Method not allowed" }, 405);
  }

  const adminId = "d9ea1914-fdba-465c-9700-5e640ff48763";
  const user = await getAuthenticatedUser(request);
  if (!user?.id) {
    return jsonResponse({ ok: false, error: "Unauthorized" }, 401);
  }
  if (user.id !== adminId) {
    return jsonResponse({ ok: false, error: "Forbidden" }, 403);
  }

  // Forward the verified user's own JWT. Do NOT use the service-role
  // secret here: the SQL function checks auth.uid() for admin identity.
  const authorization = request.headers.get("Authorization") || "";
  const response = await fetch(
    `${SUPABASE_URL}/rest/v1/rpc/xoxo_admin_email_recipients`,
    {
      method: "POST",
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: authorization,
        "Content-Type": "application/json",
        "Accept-Profile": "public",
        "Content-Profile": "public",
      },
      body: "{}",
    }
  );

  if (!response.ok) {
    console.error("XOXO Email Center recipient lookup failed", response.status);
    return jsonResponse({ ok: false, error: "Could not load recipients" }, 502);
  }

  const rows = await response.json();
  if (!Array.isArray(rows)) {
    return jsonResponse({ ok: false, error: "Invalid recipient response" }, 502);
  }

  return jsonResponse({
    ok: true,
    recipients: rows.map(row => ({
      user_id: row.user_id,
      username: row.username,
      email: row.email,
      email_verified: row.email_verified === true,
      profile_completed: row.profile_completed === true,
    })),
  });
}


/*
 * ==========================================
 * ADMIN EMAIL CENTER - SEND OFFICIAL NOTICES
 * ==========================================
 */
async function handleAdminEmailSend(request, env) {
  if (request.method !== "POST") return jsonResponse({ok:false,error:"Method not allowed"},405);
  if (!env.RESEND_API_KEY) return jsonResponse({ok:false,error:"Email sending is not configured"},500);
  const adminId = "d9ea1914-fdba-465c-9700-5e640ff48763";
  const user = await getAuthenticatedUser(request);
  if (!user?.id) return jsonResponse({ok:false,error:"Unauthorized"},401);
  if (user.id !== adminId) return jsonResponse({ok:false,error:"Forbidden"},403);

  let body;
  try { body = await request.json(); }
  catch (_) { return jsonResponse({ok:false,error:"Invalid JSON body"},400); }
  const ids = Array.isArray(body?.recipient_ids)
    ? [...new Set(body.recipient_ids.map(value => String(value || "").trim()))]
    : [];
  const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  if (!ids.length || ids.length > 50 || ids.some(id => !uuidPattern.test(id))) {
    return jsonResponse({ok:false,error:"Choose between 1 and 50 valid recipients per batch"},400);
  }
  const subject = String(body?.subject || "").trim();
  const message = String(body?.message || "").trim();
  if (!subject || subject.length > 160 || /[\r\n]/.test(subject)) {
    return jsonResponse({ok:false,error:"Subject is required and must be 160 characters or fewer"},400);
  }
  if (!message || message.length > 8000) {
    return jsonResponse({ok:false,error:"Message is required and must be 8,000 characters or fewer"},400);
  }
  if (body?.service_notice_confirmed !== true) {
    return jsonResponse({ok:false,error:"Confirm this is an official account or service notice"},400);
  }
  const idempotencyKey = String(request.headers.get("X-Xoxo-Idempotency-Key") || "").trim();
  if (!/^[A-Za-z0-9._/-]{1,200}$/.test(idempotencyKey)) {
    return jsonResponse({ok:false,error:"A valid send request ID is required"},400);
  }

  // Resolve recipients through the existing admin-only RPC using the admin's JWT.
  // Client-supplied email addresses are never trusted.
  const authorization = request.headers.get("Authorization") || "";
  const recipientResponse = await fetch(SUPABASE_URL + "/rest/v1/rpc/xoxo_admin_email_recipients", {
    method:"POST",
    headers:{
      apikey:SUPABASE_KEY,
      Authorization:authorization,
      "Content-Type":"application/json",
      "Accept-Profile":"public",
      "Content-Profile":"public"
    },
    body:"{}"
  });
  if (!recipientResponse.ok) {
    console.error("XOXO Mail Center recipient verification failed",recipientResponse.status);
    return jsonResponse({ok:false,error:"Could not verify recipients"},502);
  }
  const rows = await recipientResponse.json();
  if (!Array.isArray(rows)) return jsonResponse({ok:false,error:"Invalid recipient list"},502);
  const wanted = new Set(ids);
  const verified = rows.filter(row =>
    wanted.has(String(row.user_id)) &&
    row.email_verified === true &&
    typeof row.email === "string" &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(row.email)
  );
  if (verified.length !== ids.length) {
    return jsonResponse({ok:false,error:"One or more recipients are not verified or are no longer eligible. Refresh the recipient list."},400);
  }

  const safeHtml = escapeHtml(message).replace(/\r\n/g,"\n").replace(/\n/g,"<br>");
  const footerText = "\n\nXOXO Avenue 💜\nYou are receiving this official account/service notice because you have a verified XOXO Avenue account.\nEste aviso oficial se envía porque tienes una cuenta verificada de XOXO Avenue.\nhttps://xoxoavenue.com · support@xoxoavenue.com";
  const footerHtml = '<hr style="border:0;border-top:1px solid #eadcf8;margin:24px 0"><p style="font-size:12px;color:#6b6475;line-height:1.6">You are receiving this official account/service notice because you have a verified XOXO Avenue account.<br>Este aviso oficial se envía porque tienes una cuenta verificada de XOXO Avenue.</p><p style="font-size:12px;color:#6b6475"><a href="https://xoxoavenue.com" style="color:#9333ea">xoxoavenue.com</a> · <a href="mailto:support@xoxoavenue.com" style="color:#9333ea">support@xoxoavenue.com</a></p>';
  const emails = verified.map(row => ({
    from:"XOXO Avenue <support@xoxoavenue.com>",
    to:[row.email],
    subject,
    text:message + footerText,
    html:'<div style="font-family:Arial,Helvetica,sans-serif;max-width:640px;margin:0 auto;padding:24px;color:#2b2238;line-height:1.7"><div style="font-size:20px;font-weight:800;color:#9333ea;margin-bottom:18px">XOXO Avenue 💜</div><div style="white-space:normal;overflow-wrap:anywhere">' + safeHtml + '</div>' + footerHtml + '</div>'
  }));

  try {
    // Resend batch sends each message separately, so recipients never see one another.
    const sendResponse = await fetch("https://api.resend.com/emails/batch", {
      method:"POST",
      headers:{
        Authorization:"Bearer " + env.RESEND_API_KEY,
        "Content-Type":"application/json",
        "Idempotency-Key":request.headers.get("X-Xoxo-Idempotency-Key")
      },
      body:JSON.stringify(emails)
    });
    const responseText = await sendResponse.text();
    let result = {};
    try { result = responseText ? JSON.parse(responseText) : {}; }
    catch (_) { result = {}; }
    if (!sendResponse.ok) {
      console.error("XOXO Mail Center Resend batch failed",sendResponse.status);
      return jsonResponse({ok:false,error:"Resend could not accept this batch. Check the sender configuration and confirm delivery status before retrying."},502);
    }
    const sentCount = Array.isArray(result?.data) ? result.data.length : emails.length;
    if (sentCount !== emails.length) {
      return jsonResponse({ok:false,error:"Resend returned an unexpected batch result. Check delivery status before retrying.",sent:sentCount,expected:emails.length},502);
    }
    return jsonResponse({ok:true,sent:sentCount});
  } catch (error) {
    console.error("XOXO Mail Center send exception",String(error));
    return jsonResponse({ok:false,error:"Email service is temporarily unavailable. Check delivery status before retrying."},502);
  }
}

/*
 * ==========================================
 * MAIN WORKER
 * ==========================================
 */


/* XOXO PUBLIC SEO ROUTES V2 - Only five known public pages. */
const XOXO_PUBLIC_SEO = Object.freeze({"/about": ["About XOXO Avenue | Make Friends Online Worldwide", "Learn about XOXO Avenue, a social community where you can meet new people online, make international friends, discover interests, and share public thoughts with XOXO Whispers."], "/discover": ["Discover People & Communities Online | XOXO Avenue", "Explore public posts and communities on XOXO Avenue, discover new interests, see what people are sharing, and connect with people around the world."], "/privacy": ["Privacy Policy | XOXO Avenue", "Read the XOXO Avenue Privacy Policy to learn what information may be collected, how it is used, and how privacy is handled when you use the community."], "/terms": ["Terms of Service | XOXO Avenue", "Review the XOXO Avenue Terms of Service, including the rules and conditions for using the platform and participating in its online community."], "/guidelines": ["Community Guidelines & Safety | XOXO Avenue", "Learn how XOXO Avenue promotes respectful interactions, safer conversations, and a welcoming community through its guidelines and safety rules."]});
async function xoxoServePublicSeoRoute(request, env, url) {
  if (request.method !== 'GET' && request.method !== 'HEAD') return null;
  const route = url.pathname.replace(/\/+$/, '') || '/';
  const meta = XOXO_PUBLIC_SEO[route];
  // Localized homepage share links must bypass the generic SEO route, which emits the default English canonical/OG metadata before the language-specific preview handler can run.
  if (route === '/' && (url.searchParams.has('lang') || url.searchParams.get('xoxo_share') === '1')) return null;
  if (!meta || url.searchParams.has('profile') || url.searchParams.has('post')) return null;
  const response = await env.ASSETS.fetch(new Request(url.origin + '/', request));
  if (!response.ok || !String(response.headers.get('content-type') || '').includes('text/html')) return response;
  const canonical = 'https://xoxoavenue.com' + route;
  const image = 'https://xoxoavenue.com/xoxoavenue-social.png';
  const transformed = new HTMLRewriter()
    .on('title', {element(el) {el.setInnerContent(meta[0]);}})
    .on('meta[name="description"]', {element(el) {el.setAttribute('content',meta[1]);}})
    .on('link[rel="canonical"]', {element(el) {el.remove();}})
    .on('meta[property^="og:"]', {element(el) {el.remove();}})
    .on('meta[name^="twitter:"]', {element(el) {el.remove();}})
    .on('head', {element(el) {el.append(
      '<link rel="canonical" href="' + canonical + '">' +
      '<meta property="og:type" content="website">' +
      '<meta property="og:title" content="' + escapeHtml(meta[0]) + '">' +
      '<meta property="og:description" content="' + escapeHtml(meta[1]) + '">' +
      '<meta property="og:url" content="' + canonical + '">' +
      '<meta property="og:image" content="' + image + '">' +
      '<meta name="twitter:card" content="summary">' +
      '<meta name="twitter:title" content="' + escapeHtml(meta[0]) + '">' +
      '<meta name="twitter:description" content="' + escapeHtml(meta[1]) + '">',
      {html:true});}})
    .on('head', {element(el) {el.append(`<script id="xoxo-localized-share-hotfix">
(function(){
  try {
    var key = "friendhub_language";
    var messages = {
      it: "Unisciti a me su XOXO Avenue — conosci nuove persone, scopri community e fai nuove amicizie!",
      sv: "Häng med mig på XOXO Avenue — träffa nya människor, upptäck gemenskaper och få nya vänner!",
      de: "Komm zu XOXO Avenue — lerne neue Menschen kennen, entdecke Communities und finde neue Freunde!"
    };
    var original = "Join me on XOXO Avenue — meet people, discover communities and make new friends!";
    function fix(value) {
      if (typeof value !== "string" || value.indexOf(original) === -1) return value;
      var lang = localStorage.getItem(key);
      if (!Object.prototype.hasOwnProperty.call(messages, lang)) return value;
      return value.replace(original, messages[lang]).replace(/https:\\/\\/xoxoavenue\\.com\\/\\?lang=[a-zA-Z-]+(?:&xoxo_share=1&xoxo_v=[a-zA-Z0-9]+)?/g, "https://xoxoavenue.com/?lang=" + lang + "&xoxo_share=1&xoxo_v=20261027z10");
    }
    if (typeof navigator.share === "function") {
      var nativeShare = navigator.share.bind(navigator);
      navigator.share = function(data) {
        if (data && typeof data === "object" && typeof data.text === "string") {
          var copy = Object.assign({}, data);
          copy.text = fix(copy.text);
          return nativeShare(copy);
        }
        return nativeShare(data);
      };
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      var nativeWriteText = navigator.clipboard.writeText.bind(navigator.clipboard);
      navigator.clipboard.writeText = function(value) { return nativeWriteText(fix(value)); };
    }
  } catch (_) {}
})();
</script>`, {html:true});}})
    .transform(response);
  const headers = new Headers(transformed.headers);
  headers.set('X-XOXO-Worker','public-seo-route');
  headers.set('Cache-Control','public, max-age=60');
  return new Response(transformed.body,{status:transformed.status,statusText:transformed.statusText,headers});
}
/* END XOXO PUBLIC SEO ROUTES V2 */

const handleGuestSupport = createGuestSupportHandler({ SUPABASE_URL, jsonResponse, sendResendEmail, escapeHtml });

const XOXO_PROFILE_LOADER_STYLE = `<style id="xoxo-profile-bootstrap-loading-style">
html.xoxo-profile-bootstrap-pending,
html.xoxo-profile-bootstrap-pending body {
  background: radial-gradient(ellipse at 50% 46%, #ffe8ff 0%, #efcaff 35%, #d9a8ff 67%, #a95af0 100%) !important;
  min-height: 100%;
}
html.xoxo-profile-bootstrap-pending body { overflow: hidden !important; }
html.xoxo-profile-bootstrap-pending body > *:not(#xoxo-username-profile-loading) {
  visibility: hidden !important;
}
#xoxo-username-profile-loading {
  position: fixed; inset: 0; z-index: 2147483647;
  display: flex; align-items: center; justify-content: center;
  overflow: hidden;
  background: radial-gradient(ellipse at 50% 46%, #ffe8ff 0%, #efcaff 35%, #d9a8ff 67%, #a95af0 100%);
  color: #fff;
}
#xoxo-username-profile-loading:before,
#xoxo-username-profile-loading:after {
  content: ''; position: absolute; width: min(76vw, 620px); aspect-ratio: 1;
  border: 1px solid #fff5; border-radius: 50%;
  box-shadow: 0 0 55px #ff8df766, inset 0 0 50px #fff2; pointer-events: none;
}
#xoxo-username-profile-loading:after {
  width: min(96vw, 820px); transform: scaleY(.42) rotate(-18deg); border-color: #ffc3ff99;
}
#xoxo-username-profile-loading .brand {
  position: relative; z-index: 1; width: min(52vw, 310px); aspect-ratio: 1;
  display: grid; place-items: center; filter: drop-shadow(0 12px 28px #7020b966);
  animation: xoxoProfilePulse 1.25s ease-in-out infinite alternate;
}
#xoxo-username-profile-loading .brand svg { display: block; width: 100%; height: 100%; overflow: visible; }
#xoxo-username-profile-loading .loading-hearts {
  position: absolute; top: calc(100% + 22px); left: 50%; transform: translateX(-50%);
  display: flex; gap: 9px; font-size: 15px; color: #fff9; white-space: nowrap;
}
#xoxo-username-profile-loading .loading-hearts span:nth-child(3) {
  color: #fff; filter: drop-shadow(0 0 8px #fff); animation: xoxoHeartBeat .8s ease-in-out infinite alternate;
}
@keyframes xoxoProfilePulse { from { transform: scale(.96); opacity: .88; } to { transform: scale(1.035); opacity: 1; } }
@keyframes xoxoHeartBeat { from { transform: scale(.85); } to { transform: scale(1.22); } }
@media (max-width: 600px) {
  #xoxo-username-profile-loading .brand { width: min(70vw, 280px); }
  #xoxo-username-profile-loading:before { width: 90vw; }
  #xoxo-username-profile-loading:after { width: 112vw; }
  #xoxo-username-profile-loading .loading-hearts { top: calc(100% + 17px); font-size: 13px; gap: 7px; }
}
@media (min-width: 601px) { #xoxo-username-profile-loading .brand { width: min(28vw, 330px); } }
@media (prefers-reduced-motion: reduce) {
  #xoxo-username-profile-loading .brand,
  #xoxo-username-profile-loading .loading-hearts span:nth-child(3) { animation: none; }
}
</style>`;

const XOXO_PROFILE_LOADER_MARKUP = `<div id="xoxo-username-profile-loading" role="status" aria-label="Loading XOXO Avenue profile">
  <div class="brand" role="img" aria-label="XOXO Avenue: purple heart with XO and crown">
    <svg viewBox="0 0 300 300" aria-hidden="true">
      <defs>
        <linearGradient id="xoxoHeartFill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#edbaff"/><stop offset="48%" stop-color="#8b20e8"/><stop offset="100%" stop-color="#4d08a9"/>
        </linearGradient>
        <linearGradient id="xoxoHeartStroke" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fff"/><stop offset="55%" stop-color="#f8aaff"/><stop offset="100%" stop-color="#d9a2ff"/>
        </linearGradient>
      </defs>
      <path d="M150 258C126 237 34 174 34 104C34 40 112 26 150 78C188 26 266 40 266 104C266 174 174 237 150 258Z" fill="url(#xoxoHeartFill)" stroke="url(#xoxoHeartStroke)" stroke-width="7"/>
      <path d="M150 245C124 222 49 167 49 106C49 57 108 44 150 91C192 44 251 57 251 106C251 167 176 222 150 245Z" fill="none" stroke="#fff8ff" stroke-width="2.5"/>
      <path d="M116 39L128 15L150 34L172 15L184 39L150 53Z" fill="#a83cf4" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="116" cy="39" r="5" fill="#fff"/><circle cx="184" cy="39" r="5" fill="#fff"/>
      <path d="M150 44C144 37 135 42 139 49L150 59L161 49C165 42 156 37 150 44Z" fill="#fff"/>
      <text x="107" y="164" text-anchor="middle" font-family="Arial,sans-serif" font-size="83" font-weight="900" fill="#fff" stroke="#c56aff" stroke-width="2" paint-order="stroke">X</text>
      <path d="M193 111C176 91 150 105 160 128C166 142 193 160 193 160C193 160 220 142 226 128C236 105 210 91 193 111Z" fill="#fff" stroke="#f0aaff" stroke-width="4"/>
    </svg>
    <div class="loading-hearts" aria-hidden="true"><span>♥</span><span>♥</span><span>♥</span><span>♥</span><span>♥</span></div>
  </div>
</div>`;

function buildProfileBootstrap(profileId) {
  const serializedProfileId = JSON.stringify(String(profileId));
  const lines = [
    "(function(){",
    "  'use strict';",
    "  var profileId = " + serializedProfileId + ";",
    "  var cleanUrl = new URL(location.href);",
    "  cleanUrl.searchParams.delete('profile');",
    "  var originalUrl = cleanUrl.pathname + (cleanUrl.search ? '?' + cleanUrl.searchParams.toString() : '') + cleanUrl.hash;",
    "  var startupUrl = new URL(location.href);",
    "  startupUrl.searchParams.set('profile', profileId);",
    "  history.replaceState(history.state, '', startupUrl.pathname + '?' + startupUrl.searchParams.toString() + startupUrl.hash);",
    "  var finished = false;",
    "  var observer = null;",
    "  var poll = null;",
    "  function profileIsReady(){",
    "    var page = document.getElementById('publicProfile');",
    "    var content = document.getElementById('publicProfileContent');",
    "    if (!page || !page.classList.contains('active') || !content) return false;",
    "    if (content.querySelector('[aria-busy=\"true\"]')) return false;",
    "    var text = String(content.textContent || '').trim();",
    "    if (!text) return false;",
    "    return !/(loading profile|profil wird geladen|cargando perfil|carregando perfil|chargement du profil|ładowanie profilu|načítání profilu|laddar profil|laster inn profilen|caricamento profilo)/i.test(text);",
    "  }",
    "  function finish(){",
    "    if (finished || !profileIsReady()) return;",
    "    finished = true;",
    "    try { history.replaceState(history.state, '', originalUrl); } catch (_) {}",
    "    document.documentElement.classList.remove('xoxo-profile-bootstrap-pending');",
    "    var overlay = document.getElementById('xoxo-username-profile-loading');",
    "    if (overlay) overlay.remove();",
    "    var style = document.getElementById('xoxo-profile-bootstrap-loading-style');",
    "    if (style) style.remove();",
    "    if (observer) observer.disconnect();",
    "    if (poll) clearInterval(poll);",
    "  }",
    "  function check(){ if (profileIsReady()) finish(); }",
    "  observer = new MutationObserver(check);",
    "  if (document.documentElement) observer.observe(document.documentElement, {childList:true, subtree:true, attributes:true, attributeFilter:['class','aria-busy']});",
    "  poll = setInterval(check, 120);",
    "  check();",
    "})();"
  ];
  return '<script id="xoxo-username-profile-bootstrap">\n' + lines.join('\n') + '\n</script>';
}

export default {
  async scheduled(controller, env, ctx) {
    // Keep existing profile reminders on the original hourly schedule only.
    if (controller.cron === "0 * * * *") {
      ctx.waitUntil(handleProfileReminders(env));
      return;
    }

    // Queue processing is disabled unless the deployment flag is explicitly enabled
    // and XOXO_ACTIVITY_EMAILS_ENABLED is explicitly enabled.
    if (controller.cron === "*/5 * * * *") {
      ctx.waitUntil(handleActivityEmailQueue(env));
      return;
    }
  },

  async fetch(
    request,
    env
  ) {
    const url =
      new URL(
        request.url
      );

    /*
     * ADSENSE ADS.TXT
     * Serve the verified publisher declaration directly. This avoids SPA
     * asset fallback returning HTML or a false 404 for this crawler endpoint.
     */
    if (url.pathname === "/ads.txt" && (request.method === "GET" || request.method === "HEAD")) {
      return new Response(
        request.method === "HEAD" ? null : "google.com, pub-5183362027645294, DIRECT, f08c47fec0942fa0\n",
        {
          status: 200,
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
            "X-Content-Type-Options": "nosniff",
            "X-XOXO-Worker": "ads-txt",
          },
        }
      );
    }

    if (url.pathname === "/api/admin-email-recipients") {
      return handleAdminEmailRecipients(request, env);
    }

    if (url.pathname === "/api/admin-email-send") {
      return handleAdminEmailSend(request, env);
    }

    if (url.pathname === "/api/auth/username-login") {
      return handleUsernameLogin(request, env);
    }

    if (url.pathname === "/api/activity-presence-heartbeat" || url.pathname === "/api/guest-presence") {
      return handleActivityPresenceHeartbeat(request, env);
    }


    /*
     * ROBOTS.TXT
     * Keep public pages crawlable and point search engines to the sitemap.
     */
    if (url.pathname === "/robots.txt" && (request.method === "GET" || request.method === "HEAD")) {
      return new Response("User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /beta/\n\nSitemap: https://xoxoavenue.com/sitemap.xml\n", {
        status: 200,
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "Cache-Control": "public, max-age=3600",
          "X-Content-Type-Options": "nosniff",
          "X-XOXO-Worker": "robots",
        },
      });
    }

    /*
     * XML SITEMAP
     * Public entry point for Google Search Console.
     */

    if (url.pathname === "/sitemap.xml") {
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://xoxoavenue.com/</loc></url>
  <url><loc>https://xoxoavenue.com/about</loc></url>
  <url><loc>https://xoxoavenue.com/discover</loc></url>
  <url><loc>https://xoxoavenue.com/privacy</loc></url>
  <url><loc>https://xoxoavenue.com/terms</loc></url>
  <url><loc>https://xoxoavenue.com/guidelines</loc></url>
</urlset>`;

      return new Response(sitemap, {
        status: 200,
        headers: {
          "Content-Type": "application/xml; charset=utf-8",
          "Cache-Control": "public, max-age=3600",
          "X-Content-Type-Options": "nosniff",
          "X-XOXO-Worker": "sitemap",
        },
      });
    }


    /*
     * DELETE ACCOUNT
     */

    if (url.pathname === "/api/delete-account/request-code") {
      return handleRequestDeletionCode(request, env);
    }
    if (url.pathname === "/api/delete-account/verify-code") {
      return handleVerifyDeletionCode(request, env);
    }

    if (
      url.pathname ===
        "/api/delete-account"
    ) {
      return handleDeleteAccount(
        request,
        env
      );
    }

    /*
     * PRESENCE LOCATION
     */

    if (
      url.pathname ===
        "/api/presence-location"
    ) {
      return handlePresenceLocation(
        request,
        env
      );
    }

    /*
     * NEW PROFILE EMAIL NOTIFICATION
     */

    if (
      url.pathname ===
        "/api/new-profile-notification"
    ) {
      return handleNewProfileNotification(
        request,
        env
      );
    }

    /*
     * SUPPORT EMAIL API
     */

    if (url.pathname === "/api/support-guest") return handleGuestSupport(request, env);

    if (
      url.pathname ===
      "/api/support-email"
    ) {
      return handleSupportEmail(
        request,
        env
      );
    }

    /*
     * INBOUND SUPPORT EMAIL WEBHOOK
     */

    if (
      url.pathname ===
      "/api/support-email-inbound"
    ) {
      return handleSupportEmailInbound(
        request,
        env
      );
    }

    /*
     * PUBLIC PROFILE IMAGE
     */

    const imageMatch =
      url.pathname.match(
        /^\/profile-preview-image\/([0-9a-fA-F-]+)$/
      );

    if (imageMatch) {
      const userId =
        decodeURIComponent(
          imageMatch[1]
        );

      return serveProfileImage(
        userId
      );
    }

    const sharedPostImageMatch = url.pathname.match(/^\/post-preview-image\/([0-9a-fA-F-]{36})\/?$/);
    if (sharedPostImageMatch) {
      return serveSharedPostImage(sharedPostImageMatch[1]);
    }

    /* PUBLIC SHARED POST: server-side social preview, without unlocking the feed. */
    const sharedPostMatch = url.pathname.match(/^\/post\/([0-9a-fA-F-]{36})\/?$/);
    if (sharedPostMatch) {
      const post = await getPublicSharedPost(sharedPostMatch[1]);
      const indexResponse = await env.ASSETS.fetch(new Request(url.origin + "/", request));
      if (!post || !String(indexResponse.headers.get("content-type") || "").includes("text/html")) {
        return indexResponse;
      }
      const author = await getPublicProfile(post.user_id);
      const authorName = String(author?.username || post.username || "XOXO Avenue").trim();
      const title = authorName + " on XOXO Avenue";
      const description = String(post.content || "Discover this post on XOXO Avenue.").trim().slice(0,180) || "Discover this post on XOXO Avenue.";
      const media = String(post.media_url || "").trim();
      const image = (String(post.media_type || "").toLowerCase() === "image" && /^https:\/\//i.test(media))
        ? url.origin + "/post-preview-image/" + sharedPostMatch[1]
        : getProfileImageUrl(author, url.origin, post.user_id);
      const transformed = injectPreview(indexResponse, {title,description,image,url:url.origin + url.pathname,type:"article",imageType:image.includes("/post-preview-image/") ? "image/jpeg" : /\.webp(?:[?#]|$)/i.test(image) ? "image/webp" : /\.png(?:[?#]|$)/i.test(image) ? "image/png" : "image/jpeg"});
      const headers = new Headers(transformed.headers);
      headers.set("Cache-Control","public, max-age=60");
      headers.set("X-XOXO-Worker","shared-post-preview");
      return new Response(transformed.body,{status:transformed.status,headers});
    }

    /*
     * NORMAL PAGE
     */

    // Friendly UUID links and username-based public profile links.
    // Reserved site routes must never be interpreted as usernames.
    const friendlyProfileMatch =
      url.pathname.match(/^\/u\/([0-9a-fA-F-]{36})\/?$/);
    const reservedProfilePaths = new Set([
      "about", "discover", "privacy", "terms", "guidelines",
      "api", "u", "post", "profile-preview-image", "post-preview-image",
      "assets", "beta", "favicon.ico", "robots.txt", "sitemap.xml",
    ]);
    // Root-level static assets must bypass username resolution. Otherwise requests
    // for files such as /xoxo-username-login.js can trigger unnecessary Supabase
    // lookups before the asset is served. Keep dotted usernames valid unless the
    // final extension is one of the site's known static-resource extensions.
    const isRootStaticAsset =
      /\.(?:js|mjs|cjs|css|png|jpe?g|webp|avif|svg|ico|json|webmanifest|txt|xml|woff2?|map|gif|mp4|webm|wasm|pdf)$/i.test(url.pathname);
    const friendlyUsernameMatch =
      !friendlyProfileMatch &&
      !isRootStaticAsset &&
      url.pathname.match(/^\/([A-Za-z0-9][A-Za-z0-9._-]{0,29})\/?$/) &&
      !reservedProfilePaths.has(url.pathname.replace(/^\//, "").replace(/\/$/, "").toLowerCase())
        ? url.pathname.replace(/^\//, "").replace(/\/$/, "")
        : null;
    let profileId =
      friendlyProfileMatch
        ? friendlyProfileMatch[1]
        : url.searchParams.get("profile");

    if (!profileId && friendlyUsernameMatch && (request.method === "GET" || request.method === "HEAD")) {
      profileId = await getPublicProfileIdByUsername(friendlyUsernameMatch);
    }

    // A resolved public profile must take priority over generic SEO/SPA routes.
    // Otherwise the custom domain can return Home before username-profile rendering.
    // A clean /username path must reach the profile resolver/client fallback.
    // Generic SEO routing can otherwise serve Home and swallow the profile route.
    if (!profileId && !friendlyUsernameMatch) {
      const publicSeoResponse = await xoxoServePublicSeoRoute(request, env, url);
      if (publicSeoResponse) return publicSeoResponse;
    }

    // Stay Safe, Sweetheart! — production integration.
    // Keep workers.dev query flags available for isolated BETA review,
    // while the real XOXO Avenue domain loads the same tested safety surface.
    const xoxoSafetyChatBeta = url.searchParams.get("xoxo_safety_chat_beta") === "1";
    const xoxoSafetyAdminBeta = url.searchParams.get("xoxo_safety_admin_beta") === "1";
    const isSafetyBetaHost = url.hostname.endsWith(".workers.dev");
    const isXoxoProductionHost = url.hostname === "xoxoavenue.com" || url.hostname === "www.xoxoavenue.com";
    const enableSafetyChat = request.method === "GET" && (isXoxoProductionHost || (isSafetyBetaHost && xoxoSafetyChatBeta));
    const enableSafetyAdmin = request.method === "GET" && (isXoxoProductionHost || (isSafetyBetaHost && xoxoSafetyAdminBeta));
    if (url.pathname === "/" && (enableSafetyChat || enableSafetyAdmin)) {
      const preview = await env.ASSETS.fetch(request);
      if (preview.ok && String(preview.headers.get("content-type") || "").includes("text/html")) {
        const chatScripts = enableSafetyChat ?
          '<script src="/xoxo-username-login.js" defer></script>' +
          '<script src="/xoxo-email-settings.js" defer></script>' +
          '<script src="/xoxo-username-cooldown-i18n.js" defer></script>' +
          '<script src="/beta/stay-safe-sweetheart.js" defer></script>' +
          '<script src="/beta/stay-safe-report-form.js" defer></script>' +
          '<script src="/beta/stay-safe-evidence-picker.js" defer></script>' +
          '<script src="/beta/stay-safe-browser-report-adapter.js" defer></script>' +
          '<script src="/beta/stay-safe-browser-flow.js" defer></script>' +
          '<script src="/beta/stay-safe-chat-preview-bridge.js" defer></script>' +
          '<style id="xoxo-single-message-report-flag-hide">.xoxo-dm-report-flag{display:none!important}</style>' +
          '<script src="/xoxo-guest-support-ui.js" defer></script>' : "";
        const adminScripts = enableSafetyAdmin ?
          '<script src="/beta/admin-report-queue.js" defer></script>' +
          '<script src="/beta/admin-report-panel-bridge.js" defer></script>' +
          '<script src="/beta/admin-email-center.js" defer></script>' : "";
        const updated = new HTMLRewriter().on("head", { element(element) { element.append(chatScripts + adminScripts + '<style id="xoxo-whisper-guest-cta-hidden-fix">.xoxo-public-guest-cta[hidden],#xoxoDwGuestCta[hidden]{display:none!important}</style>' + '<script id="xoxo-whisper-signed-in-reply-label-fix">(function(){var labels={en:"💬 Reply",es:"💬 Responder","pt-BR":"💬 Responder",de:"💬 Antworten",nb:"💬 Svar",pl:"💬 Odpowiedz",fr:"💬 Répondre",cs:"💬 Odpovědět",sv:"💬 Svara",it:"💬 Rispondi"};function fix(){if(typeof currentUser==="undefined"||!currentUser||!currentUser.id)return;var lang="en";try{lang=localStorage.getItem("friendhub_language")||"en"}catch(e){}var label=labels[lang]||labels.en;document.querySelectorAll("#xoxoDiscoverWhispers .xoxo-dw-reply").forEach(function(button){if(button.textContent!==label)button.textContent=label})}var observer=new MutationObserver(fix);observer.observe(document.documentElement,{childList:true,subtree:true});if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",fix,{once:true});else fix()})();</script>', { html: true }); } }).transform(preview);
        const headers = new Headers(updated.headers);
        headers.set("Cache-Control", "no-store");
        headers.set("X-XOXO-Worker", isXoxoProductionHost ? "safety-production" : enableSafetyChat && enableSafetyAdmin ? "safety-combined-beta-opt-in" : enableSafetyChat ? "safety-chat-beta-opt-in" : "admin-report-beta-opt-in");
        return new Response(updated.body, { status: updated.status, statusText: updated.statusText, headers });
      }
    }

    const xoxoShareLanguageRaw = String(url.searchParams.get("lang") || "").trim().toLowerCase().replace(/_/g, "-");
    const xoxoShareLanguage = xoxoShareLanguageRaw === "pt" || xoxoShareLanguageRaw.startsWith("pt-")
      ? "pt-br"
      : xoxoShareLanguageRaw === "no" || xoxoShareLanguageRaw === "nb" || xoxoShareLanguageRaw.startsWith("nb-")
        ? "nb"
        : xoxoShareLanguageRaw.split("-")[0];
    const xoxoShareDescriptions = {
      es: "Conoce personas, haz nuevos amigos y descubre comunidades en XOXO Avenue.",
      en: "Meet people, make friends, and discover communities on XOXO Avenue.",
      "pt-br": "Conheça pessoas, faça novos amigos e descubra comunidades no XOXO Avenue.",
      fr: "Rencontrez de nouvelles personnes, faites-vous de nouveaux amis et découvrez des communautés sur XOXO Avenue.",
      pl: "Poznawaj ludzi, nawiązuj nowe znajomości i odkrywaj społeczności na XOXO Avenue.",
      de: "Lerne neue Menschen kennen, finde neue Freunde und entdecke Communities auf XOXO Avenue.",
      nb: "Møt nye mennesker, få nye venner og oppdag fellesskap på XOXO Avenue.",
      cs: "Poznávejte nové lidi, najděte nové přátele a objevujte komunity na XOXO Avenue.",
      sv: "Träffa nya människor, få nya vänner och upptäck gemenskaper på XOXO Avenue.",
      it: "Conosci nuove persone, fai nuove amicizie e scopri community su XOXO Avenue."
    };
    const xoxoShareDescription = xoxoShareDescriptions[xoxoShareLanguage];
    if (!profileId && url.pathname === "/" && xoxoShareDescription &&
        (request.method === "GET" || request.method === "HEAD") &&
        !url.searchParams.has("post")) {
      const page = await env.ASSETS.fetch(request);
      if (page.ok && String(page.headers.get("content-type") || "").includes("text/html")) {
        const localized = new HTMLRewriter()
          .on('meta[property="og:description"]', {
            element(el) { el.setAttribute("content", xoxoShareDescription); }
          })
          .on('meta[name="twitter:description"]', {
            element(el) { el.setAttribute("content", xoxoShareDescription); }
          })
          .on('meta[name="description"]', {
            element(el) { el.setAttribute("content", xoxoShareDescription); }
          })
          .transform(page);
        const headers = new Headers(localized.headers);
        headers.set("X-XOXO-Worker", "localized-home-share");
        return new Response(localized.body, {
          status: localized.status, statusText: localized.statusText, headers
        });
      }
      return page;
    }

    if (!profileId) {
      const response = await env.ASSETS.fetch(request);
      const isHtml = String(response.headers.get("content-type") || "").includes("text/html");
      const isUsernameProfile = !!friendlyUsernameMatch &&
        (request.method === "GET" || request.method === "HEAD");
      let page = response;

      // If the server-side username lookup is unavailable, still let the
      // existing client resolve and open the clean /username profile route.
      if (isHtml && isUsernameProfile && request.method === "GET") {
        const username = JSON.stringify(String(friendlyUsernameMatch));
        const routeScript = `<script id="xoxo-clean-username-profile-route">
(function(){
  var username = ${username};
  var attempts = 0;
  var timer = setInterval(function(){
    attempts++;
    if (typeof window.openPublicProfileByUsername === "function") {
      clearInterval(timer);
      Promise.resolve(window.openPublicProfileByUsername(username)).catch(function(error){
        console.error("[XOXO shared profile] Could not open username profile:", error);
      });
    } else if (attempts >= 240) {
      clearInterval(timer);
      console.error("[XOXO shared profile] Profile opener was not available.");
    }
  }, 50);
})();
</script>`;
        page = new HTMLRewriter()
          .on("head", { element(element) { element.append(routeScript, { html: true }); } })
          .transform(response);
      }

      if (isHtml) {
        // The guest CTA has an author-level display:flex rule, which overrides
        // the browser's default [hidden] behavior. Restore hidden semantics so
        // authenticated members do not see the public join invitation.
        page = new HTMLRewriter()
          .on("head", {
            element(element) {
              element.append(
                '<style id="xoxo-whisper-guest-cta-hidden-fix">.xoxo-public-guest-cta[hidden],#xoxoDwGuestCta[hidden]{display:none!important}</style>',
                { html: true }
              );
            },
          })
          .transform(page);
      }
      if (isHtml && request.method === "GET") page = injectXoxoUpdateNotice(page);

      const headers = new Headers(page.headers);
      headers.set("X-XOXO-Worker", isUsernameProfile ? "username-profile-client-fallback" : "normal-page");
      return new Response(page.body, {
        status: page.status,
        statusText: page.statusText,
        headers,
      });
    }

    /*
     * LOAD PUBLIC PROFILE
     */

    const profile =
      await getPublicProfile(
        profileId
      );

    if (!profile) {
      const response =
        await env.ASSETS.fetch(
          request
        );

      const headers =
        new Headers(
          response.headers
        );

      headers.set(
        "X-XOXO-Worker",
        "profile-not-found"
      );

      return new Response(
        response.body,
        {
          status:
            response.status,
          statusText:
            response.statusText,
          headers,
        }
      );
    }

    /*
     * LOAD XOXO INDEX
     */

    // Fetch the SPA shell without forwarding conditional headers from the
    // shared-profile request. A 304 here has no HTML body for HTMLRewriter.
    const indexHeaders = new Headers(request.headers);
    ["if-none-match", "if-modified-since", "if-match", "if-unmodified-since", "range"].forEach((name) => indexHeaders.delete(name));
    const indexRequest = new Request(`${url.origin}/`, {
      method: request.method,
      headers: indexHeaders,
    });

    const assetResponse =
      await env.ASSETS.fetch(
        indexRequest
      );

    const contentType =
      assetResponse.headers.get(
        "content-type"
      ) || "";

    if (
      !contentType.includes(
        "text/html"
      )
    ) {
      const headers =
        new Headers(
          assetResponse.headers
        );

      headers.set(
        "X-XOXO-Worker",
        "profile-non-html"
      );

      return new Response(
        assetResponse.body,
        {
          status:
            assetResponse.status,
          statusText:
            assetResponse.statusText,
          headers,
        }
      );
    }

    /*
     * DYNAMIC PROFILE METADATA
     */

    const username =
      String(
        profile.username ||
          "@XOXOAvenue"
      ).trim();

    const metadata = {
      type: "profile",
      title:
        `${username} · XOXO Avenue`,

      description:
        "Join XOXO Avenue! 💜 Meet new people, make friends, and connect with people around the world.",

      image:
        getProfileImageUrl(
          profile,
          url.origin,
          profileId
        ),

      imageType: /\.webp(?:[?#]|$)/i.test(String(profile.profile_photo || ""))
        ? "image/webp"
        : /\.png(?:[?#]|$)/i.test(String(profile.profile_photo || ""))
          ? "image/png"
          : "image/jpeg",

      url:
        friendlyUsernameMatch
          ? `${url.origin}/${encodeURIComponent(friendlyUsernameMatch)}`
          : friendlyProfileMatch
            ? `${url.origin}/u/${encodeURIComponent(profileId)}`
            : `${url.origin}/?profile=${encodeURIComponent(profileId)}`,
    };

    /*
     * OPEN GRAPH / SOCIAL PREVIEW
     */

    let transformed =
      injectPreview(
        assetResponse,
        metadata
      );

    // The client app reads ?profile=ID during checkSession(). The server
    // renders the cover before the browser can paint Home; the bootstrap only
    // observes the real profile state and releases the cover once it is ready.
    if (request.method === "GET") {
      const bootstrap = buildProfileBootstrap(profileId);
      transformed = new HTMLRewriter()
        .on("html", {
          element(element) {
            const classes = (element.getAttribute("class") || "").split(/\s+/).filter(Boolean);
            if (!classes.includes("xoxo-profile-bootstrap-pending")) classes.push("xoxo-profile-bootstrap-pending");
            element.setAttribute("class", classes.join(" "));
          },
        })
        .on("head", {
          element(element) {
            element.prepend(XOXO_PROFILE_LOADER_STYLE + bootstrap, { html: true });
          },
        })
        .on("body", {
          element(element) {
            element.prepend(XOXO_PROFILE_LOADER_MARKUP, { html: true });
          },
        })
        .transform(transformed);
    }

    if (request.method === "GET") transformed = injectXoxoUpdateNotice(transformed);

    const headers =
      new Headers(
        transformed.headers
      );

    headers.set(
      "Cache-Control",
      "public, max-age=60"
    );

    headers.set(
      "X-XOXO-Worker",
      "profile-preview"
    );

    return new Response(
      transformed.body,
      {
        status:
          transformed.status,
        statusText:
          transformed.statusText,
        headers,
      }
    );
  },
};
