/* =========================================================
   AgoraBela · CAPA DE DATOS
   La usan el catálogo (index.html) y el panel (admin.html).
   - Con config.js lleno  → Supabase (base de datos + fotos).
   - Con config.js vacío  → modo demostración (localStorage),
     sembrado con los productos de ejemplo de productos.js.
   ========================================================= */
window.AB = (() => {
  const C = window.AGORABELA_CONFIG || {};
  const remoto = !!(C.supabaseUrl && C.supabaseAnonKey);
  const BASE = window.AGORABELA || { tienda: {}, CATEGORIAS: [], productos: [] };
  const TIENDA_FIJA = { nombre: "AgoraBela", lema: "Cosméticos capilares", moneda: "$" };

  /* ---------- Supabase ---------- */
  let sb = null;
  async function cliente() {
    if (!sb) {
      const { createClient } = await import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm");
      sb = createClient(C.supabaseUrl, C.supabaseAnonKey);
    }
    return sb;
  }
  const dePg = r => ({
    id: r.id, nombre: r.nombre || "", categoria: r.categoria || "", precio: Number(r.precio) || 0,
    descripcion: r.descripcion || "", disponible: !!r.disponible, nuevo: !!r.nuevo, visible: r.visible !== false,
    vendidos: r.vendidos || 0, foto: r.foto || "", composicion: r.composicion || "",
    modoDeUso: r.modo_de_uso || "", video: r.video || "", creado: r.creado
  });
  const aPg = p => ({
    nombre: p.nombre, categoria: p.categoria || null, precio: Number(p.precio) || 0,
    descripcion: p.descripcion || null, disponible: !!p.disponible, nuevo: !!p.nuevo, visible: p.visible !== false,
    vendidos: parseInt(p.vendidos) || 0, foto: p.foto || null, composicion: p.composicion || null,
    modo_de_uso: p.modoDeUso || null, video: p.video || null
  });
  const deAjustesPg = a => ({
    mensaje: a?.mensaje || "", envios: a?.envios || "", whatsapp: a?.whatsapp || "",
    instagram: a?.instagram || "", tiktok: a?.tiktok || "",
    categorias: a?.categorias || []
  });
  const falla = (error) => { if (error) throw new Error(error.message || String(error)); };

  /* ---------- modo demostración ---------- */
  const LLAVE = "agorabela-demo-v1";
  function demo() {
    let d = null;
    try { d = JSON.parse(localStorage.getItem(LLAVE)); } catch (e) {}
    if (!d) {
      d = {
        ajustes: {
          mensaje: BASE.tienda.mensaje || "", envios: BASE.tienda.envios || "",
          whatsapp: "", instagram: "", tiktok: "", categorias: [...(BASE.CATEGORIAS || [])]
        },
        productos: (BASE.productos || []).map((p, i) => ({ visible: true, ...p, creado: new Date(Date.now() - i * 60000).toISOString() }))
      };
      localStorage.setItem(LLAVE, JSON.stringify(d));
    }
    return d;
  }
  const guardarDemo = d => {
    try { localStorage.setItem(LLAVE, JSON.stringify(d)); }
    catch (e) { throw new Error("El navegador se quedó sin espacio para el modo demostración (fotos muy pesadas)."); }
  };
  const idNuevo = () => (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2));

  /* ---------- foto: reducir antes de subir ---------- */
  async function reducirFoto(file, max = remoto ? 1200 : 700, calidad = remoto ? 0.84 : 0.72) {
    const url = URL.createObjectURL(file);
    try {
      const img = await new Promise((ok, mal) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => mal(new Error("No se pudo leer la imagen.")); i.src = url; });
      const k = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
      const c = document.createElement("canvas");
      c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
      const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height);
      g.drawImage(img, 0, 0, c.width, c.height);
      return await new Promise(ok => c.toBlob(ok, "image/jpeg", calidad));
    } finally { URL.revokeObjectURL(url); }
  }
  const aDataURL = blob => new Promise(ok => { const r = new FileReader(); r.onload = () => ok(r.result); r.readAsDataURL(blob); });
  const rutaEnBucket = url => { const m = String(url || "").match(/\/storage\/v1\/object\/public\/productos\/(.+)$/); return m ? decodeURIComponent(m[1]) : null; };

  /* ---------- API pública ---------- */
  return {
    remoto,

    /** Datos para el catálogo: { tienda, CATEGORIAS, productos } (solo visibles). */
    async cargar() {
      if (!remoto) {
        const d = demo();
        return {
          tienda: { ...TIENDA_FIJA, mensaje: d.ajustes.mensaje, envios: d.ajustes.envios, whatsapp: d.ajustes.whatsapp, instagram: d.ajustes.instagram || "", tiktok: d.ajustes.tiktok || "" },
          CATEGORIAS: d.ajustes.categorias,
          productos: d.productos.filter(p => p.visible !== false).sort((a, b) => String(b.creado).localeCompare(String(a.creado)))
        };
      }
      const s = await cliente();
      const [a, p] = await Promise.all([
        s.from("ajustes").select("*").eq("id", 1).maybeSingle(),
        s.from("productos").select("*").eq("visible", true).order("creado", { ascending: false })
      ]);
      falla(a.error); falla(p.error);
      const aj = deAjustesPg(a.data);
      return {
        tienda: { ...TIENDA_FIJA, mensaje: aj.mensaje, envios: aj.envios, whatsapp: aj.whatsapp, instagram: aj.instagram, tiktok: aj.tiktok },
        CATEGORIAS: aj.categorias,
        productos: p.data.map(dePg)
      };
    },

    /* ----- sesión (solo panel) ----- */
    async sesion() {
      if (!remoto) return { email: "demo", demo: true };
      const s = await cliente();
      const { data } = await s.auth.getSession();
      return data.session ? { email: data.session.user.email } : null;
    },
    async entrar(email, clave) {
      const s = await cliente();
      const { error } = await s.auth.signInWithPassword({ email, password: clave });
      if (error) throw new Error(/invalid/i.test(error.message) ? "Correo o contraseña incorrectos." : error.message);
      const { data, error: e2 } = await s.from("admins").select("email").limit(1);
      if (e2 || !data?.length) { await s.auth.signOut(); throw new Error("Esta cuenta no tiene permiso para administrar el catálogo."); }
    },
    async salir() { if (remoto) await (await cliente()).auth.signOut(); },

    /* ----- productos (panel) ----- */
    async todos() {
      if (!remoto) return [...demo().productos].sort((a, b) => String(b.creado).localeCompare(String(a.creado)));
      const s = await cliente();
      const { data, error } = await s.from("productos").select("*").order("creado", { ascending: false });
      falla(error); return data.map(dePg);
    },
    async guardar(p) {
      if (!remoto) {
        const d = demo();
        const i = d.productos.findIndex(x => x.id === p.id);
        const fila = { ...p, id: p.id || idNuevo(), creado: p.creado || new Date().toISOString() };
        if (i >= 0) d.productos[i] = fila; else d.productos.push(fila);
        guardarDemo(d); return fila;
      }
      const s = await cliente();
      const q = p.id ? s.from("productos").update(aPg(p)).eq("id", p.id) : s.from("productos").insert(aPg(p));
      const { data, error } = await q.select().single();
      falla(error); return dePg(data);
    },
    async cambiar(id, campos) {   // cambio rápido (ej. disponible)
      if (!remoto) {
        const d = demo(); const p = d.productos.find(x => x.id === id);
        if (p) Object.assign(p, campos); guardarDemo(d); return;
      }
      const s = await cliente();
      const { error } = await s.from("productos").update(campos).eq("id", id); falla(error);
    },
    async borrar(p) {
      if (!remoto) { const d = demo(); d.productos = d.productos.filter(x => x.id !== p.id); guardarDemo(d); return; }
      const s = await cliente();
      const { error } = await s.from("productos").delete().eq("id", p.id); falla(error);
      const ruta = rutaEnBucket(p.foto); if (ruta) await s.storage.from("productos").remove([ruta]);
    },
    async subirFoto(file) {
      const blob = await reducirFoto(file);
      if (!remoto) return aDataURL(blob);
      const s = await cliente();
      const nombre = `${idNuevo()}.jpg`;
      const { error } = await s.storage.from("productos").upload(nombre, blob, { contentType: "image/jpeg", cacheControl: "31536000" });
      falla(error);
      return s.storage.from("productos").getPublicUrl(nombre).data.publicUrl;
    },
    async quitarFoto(url) {
      if (!remoto) return;
      const ruta = rutaEnBucket(url); if (ruta) await (await cliente()).storage.from("productos").remove([ruta]);
    },

    /* ----- ajustes (panel) ----- */
    async ajustes() {
      if (!remoto) return { ...demo().ajustes };
      const s = await cliente();
      const { data, error } = await s.from("ajustes").select("*").eq("id", 1).maybeSingle();
      falla(error); return deAjustesPg(data);
    },
    async guardarAjustes(a) {
      if (!remoto) { const d = demo(); d.ajustes = { ...a }; guardarDemo(d); return; }
      const s = await cliente();
      const { error } = await s.from("ajustes").update({
        mensaje: a.mensaje, envios: a.envios, whatsapp: a.whatsapp,
        instagram: a.instagram || null, tiktok: a.tiktok || null, categorias: a.categorias
      }).eq("id", 1);
      falla(error);
    },
    reiniciarDemo() { localStorage.removeItem(LLAVE); }
  };
})();
