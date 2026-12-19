null;
var l;
l || (l = typeof Module !== 'undefined' ? Module : {});
(function(F) {
    function Tb(a, b, c, d) {
        a || (a = this);
        this.parent = a;
        this.Rg = a.Rg;
        this.xi = null;
        this.id = g.dm++;
        this.name = b;
        this.mode = c;
        this.Kg = {};
        this.Ng = {};
        this.Bi = d
    }
    function R(a) {
        return "string" != typeof a ? 0 : xa(a)
    }
    function vd() {
        window.onbeforeunload = null;
        location.reload(!0)
    }
    function Ub(a, b) {
        mb += b;
        10485760 < mb && (mb = 0,
        Vb = new TextDecoder("utf8"));
        return Vb.decode(O.subarray(a, a + b))
    }
    function wd(a, b) {
        function c() {
            return O[a++]
        }
        function d() {
            let H = O[a] | O[a + 1] << 8 | O[a + 2] << 16 | O[a + 3] << 24;
            a += 4;
            return H
        }
        function e() {
            let H = v.getInt32(a - q, !0);
            a += 4;
            return H
        }
        function f() {
            let H = v.getFloat32(a - q, !0);
            a += 4;
            return H
        }
        function h() {
            let H = a;
            for (; 0 != O[H]; )
                H++;
            let G = Ub(a, H - a);
            a = H + 1;
            return G
        }
        function n(H) {
            let G = a;
            a += H;
            return new Uint8Array(O.buffer,G,H)
        }
        const q = a
          , u = a + b
          , v = new DataView(O.buffer,a,b);
        let A = -1;
        for (; !(a >= u); ) {
            let H = c();
            switch (H) {
            case 0:
                let G = d()
                  , ca = d()
                  , B = d()
                  , P = c();
                if (P & 4)
                    var C = new OffscreenCanvas(ca,B);
                else
                    C = document.createElement("canvas"),
                    C.width = ca,
                    C.height = B;
                var r = C.getContext("2d", {
                    storage: P & 1 ? "discardable" : "persistent",
                    alpha: !!(P & 2),
                    willReadFrequently: !1
                });
                y[G] = r;
                C.oncontextlost = function() {
                    Ta();
                    y[G] == r && Wb(G)
                }
                ;
                C.oncontextrestored = function() {
                    Ta();
                    y[G] == r && Xb(G)
                }
                ;
                break;
            case 1:
                let V = d();
                C = y[V].canvas;
                delete C.oncontextlost;
                delete C.oncontextrestored;
                C.width = 0;
                C.height = 0;
                y[V] = null;
                break;
            case 2:
                let fa = d()
                  , U = c();
                y[fa].direction = U ? "ltr" : "rtl";
                break;
            case 3:
                y[d()].save();
                break;
            case 4:
                y[d()].restore();
                break;
            case 5:
                y[d()].setTransform(1, 0, 0, 1, 0, 0);
                break;
            case 6:
                let nb = d()
                  , ta = f()
                  , xd = f()
                  , yd = f()
                  , zd = f()
                  , Ad = f()
                  , Bd = f();
                y[nb].setTransform(ta, xd, yd, zd, Ad, Bd);
                break;
            case 7:
                let Cd = d()
                  , Dd = d()
                  , Ed = d();
                C = y[Cd].canvas;
                C.width = Dd;
                C.height = Ed;
                break;
            case 8:
                y[d()].fill();
                break;
            case 9:
                y[d()].stroke();
                break;
            case 10:
                let Fd = d()
                  , Gd = d()
                  , Hd = c();
                y[Fd].fill(ka[Gd], Hd & 1 ? "nonzero" : "evenodd");
                break;
            case 11:
                let Id = d()
                  , Jd = d();
                y[Id].stroke(ka[Jd]);
                break;
            case 12:
                y[d()].clip();
                break;
            case 13:
                let Kd = d()
                  , Ld = d();
                y[Kd].clip(ka[Ld]);
                break;
            case 14:
                y[d()].beginPath();
                break;
            case 15:
                y[d()].closePath();
                break;
            case 16:
                let Md = d()
                  , Nd = f()
                  , Od = f()
                  , Pd = f()
                  , Qd = f();
                y[Md].rect(Nd, Od, Pd, Qd);
                break;
            case 17:
                let Rd = d()
                  , Yb = y[Rd]
                  , Zb = Yb.canvas;
                Yb.clearRect(0, 0, Zb.width, Zb.height);
                break;
            case 18:
                let Sd = d()
                  , Td = f()
                  , Ud = f()
                  , Vd = f()
                  , Wd = f();
                y[Sd].clearRect(Td, Ud, Vd, Wd);
                break;
            case 19:
                let Xd = d()
                  , Yd = f()
                  , Zd = f()
                  , $d = f()
                  , ae = f();
                y[Xd].fillRect(Yd, Zd, $d, ae);
                break;
            case 20:
                let be = d()
                  , ce = f()
                  , de = f()
                  , ee = f()
                  , fe = f();
                y[be].strokeRect(ce, de, ee, fe);
                break;
            case 21:
                let ge = d()
                  , $b = c()
                  , ac = c()
                  , bc = c();
                y[ge].fillStyle = String.fromCharCode(35, Z($b >> 4 & 15), Z($b & 15), Z(ac >> 4 & 15), Z(ac & 15), Z(bc >> 4 & 15), Z(bc & 15));
                break;
            case 22:
                let he = d()
                  , cc = c()
                  , dc = c()
                  , ec = c();
                y[he].strokeStyle = String.fromCharCode(35, Z(cc >> 4 & 15), Z(cc & 15), Z(dc >> 4 & 15), Z(dc & 15), Z(ec >> 4 & 15), Z(ec & 15));
                break;
            case 23:
                let ie = d()
                  , je = d();
                y[ie].fillStyle = ra[je];
                break;
            case 24:
                let ke = d()
                  , le = d();
                y[ke].strokeStyle = ra[le];
                break;
            case 25:
                let me = d()
                  , ne = f();
                y[me].globalAlpha = ne;
                break;
            case 26:
                let oe = d()
                  , pe = f()
                  , qe = f();
                y[oe].moveTo(pe, qe);
                break;
            case 27:
                let re = d()
                  , se = f()
                  , te = f();
                y[re].lineTo(se, te);
                break;
            case 28:
                let ue = d()
                  , ve = f()
                  , we = f()
                  , xe = f()
                  , ye = f();
                y[ue].quadraticCurveTo(ve, we, xe, ye);
                break;
            case 29:
                let ze = d()
                  , Ae = f()
                  , Be = f()
                  , Ce = f()
                  , De = f()
                  , Ee = f()
                  , Fe = f();
                y[ze].bezierCurveTo(Ae, Be, Ce, De, Ee, Fe);
                break;
            case 30:
                let Ge = d()
                  , He = f()
                  , Ie = f()
                  , Je = f()
                  , Ke = f()
                  , Le = f()
                  , Me = f()
                  , Ne = f()
                  , Oe = f();
                Ea[0] = Le;
                Ea[1] = Me;
                Ea[2] = Ne;
                Ea[3] = Oe;
                y[Ge].roundRect(He, Ie, Je, Ke, Ea);
                break;
            case 31:
                let Pe = d()
                  , Qe = f()
                  , Re = f()
                  , Se = f()
                  , Te = f()
                  , Ue = f()
                  , Ve = c();
                y[Pe].arc(Qe, Re, Se, Te, Ue, !!(Ve & 1));
                break;
            case 32:
                let We = d()
                  , Xe = f()
                  , Ye = f()
                  , Ze = f()
                  , $e = f()
                  , af = f()
                  , bf = f()
                  , cf = f()
                  , df = c();
                y[We].ellipse(Xe, Ye, Ze, $e, af, bf, cf, !!(df & 1));
                break;
            case 33:
                let ef = d()
                  , ff = f();
                y[ef].lineWidth = ff;
                break;
            case 34:
                let gf = d()
                  , hf = d()
                  , jf = f()
                  , kf = f();
                y[gf].drawImage(y[hf].canvas, jf, kf);
                break;
            case 35:
                let lf = d()
                  , mf = d()
                  , nf = f()
                  , of = f()
                  , pf = f()
                  , qf = f();
                y[lf].drawImage(y[mf].canvas, nf, of, pf, qf);
                break;
            case 36:
                let rf = d()
                  , sf = d()
                  , tf = f()
                  , uf = f()
                  , vf = f()
                  , wf = f()
                  , xf = f()
                  , yf = f()
                  , zf = f()
                  , Af = f();
                y[rf].drawImage(y[sf].canvas, tf, uf, vf, wf, xf, yf, zf, Af);
                break;
            case 37:
                let Bf = d()
                  , Cf = d()
                  , Df = f()
                  , Ef = f();
                y[Bf].drawImage(ua[Cf], Df, Ef);
                break;
            case 38:
                let Ff = d()
                  , Gf = d()
                  , Hf = f()
                  , If = f()
                  , Jf = f()
                  , Kf = f();
                y[Ff].drawImage(ua[Gf], Hf, If, Jf, Kf);
                break;
            case 39:
                let Lf = d()
                  , Mf = d()
                  , Nf = f()
                  , Of = f()
                  , Pf = f()
                  , Qf = f()
                  , Rf = f()
                  , Sf = f()
                  , Tf = f()
                  , Uf = f();
                y[Lf].drawImage(ua[Mf], Nf, Of, Pf, Qf, Rf, Sf, Tf, Uf);
                break;
            case 40:
                let Vf = d()
                  , Wf = f()
                  , Xf = f()
                  , Yf = h();
                y[Vf].fillText(Yf, Wf, Xf);
                break;
            case 41:
                let Zf = d()
                  , $f = f()
                  , ag = f()
                  , bg = h();
                y[Zf].strokeText(bg, $f, ag);
                break;
            case 42:
                let cg = d()
                  , dg = f();
                y[cg].font = "700 " + (2048 * dg | 0) / 2048 + "px Game, Microsoft YaHei, sans-serif";
                break;
            case 43:
                let ob = d();
                switch (c()) {
                default:
                case 0:
                    y[ob].textAlign = "left";
                    break;
                case 1:
                    y[ob].textAlign = "center";
                    break;
                case 2:
                    y[ob].textAlign = "right"
                }
                break;
            case 44:
                let pb = d();
                switch (c()) {
                case 0:
                    y[pb].lineCap = "butt";
                    break;
                case 1:
                    y[pb].lineCap = "round";
                    break;
                case 2:
                    y[pb].lineCap = "square"
                }
                break;
            case 45:
                let qb = d();
                switch (c()) {
                case 0:
                    y[qb].lineJoin = "miter";
                    break;
                case 1:
                    y[qb].lineJoin = "round";
                    break;
                case 2:
                    y[qb].lineJoin = "bevel"
                }
                break;
            case 46:
                let eg = d()
                  , fg = f();
                y[eg].miterLimit = fg;
                break;
            case 47:
                let gg = d()
                  , hg = f()
                  , ig = f();
                rb[0] = hg;
                rb[1] = ig;
                y[gg].setLineDash(rb);
                break;
            case 48:
                let jg = d();
                y[jg].setLineDash(kg);
                break;
            case 49:
                let lg = d()
                  , mg = f();
                y[lg].lineDashOffset = mg;
                break;
            case 50:
                let da = d();
                switch (c()) {
                case 0:
                    y[da].globalCompositeOperation = "source-over";
                    break;
                case 1:
                    y[da].globalCompositeOperation = "source-in";
                    break;
                case 2:
                    y[da].globalCompositeOperation = "source-atop";
                    break;
                case 3:
                    y[da].globalCompositeOperation = "destination-over";
                    break;
                case 4:
                    y[da].globalCompositeOperation = "destination-in";
                    break;
                case 5:
                    y[da].globalCompositeOperation = "destination-out";
                    break;
                case 6:
                    y[da].globalCompositeOperation = "screen";
                    break;
                case 7:
                    y[da].globalCompositeOperation = "copy";
                    break;
                case 8:
                    y[da].globalCompositeOperation = "difference";
                    break;
                case 9:
                    y[da].globalCompositeOperation = "lighter";
                    break;
                case 10:
                    y[da].globalCompositeOperation = "multiply";
                    break;
                case 11:
                    y[da].globalCompositeOperation = "saturation";
                    break;
                case 12:
                    y[da].globalCompositeOperation = "hue";
                    break;
                case 13:
                    y[da].globalCompositeOperation = "overlay";
                    break;
                case 14:
                    y[da].globalCompositeOperation = "darken";
                    break;
                case 15:
                    y[da].globalCompositeOperation = "hard-light";
                    break;
                case 16:
                    y[da].globalCompositeOperation = "soft-light"
                }
                break;
            case 51:
                let ng = d()
                  , fc = d()
                  , gc = d()
                  , og = e()
                  , pg = e()
                  , qg = a
                  , hc = 4 * fc * gc;
                a += hc;
                y[ng].putImageData(new ImageData(new Uint8ClampedArray(W.buffer,qg,hc),fc,gc), og, pg);
                break;
            case 52:
                let rg = d()
                  , sg = c();
                y[rg].imageSmoothingEnabled = !!sg;
                break;
            case 53:
                let tg = d()
                  , ic = h()
                  , ug = c()
                  , jc = document.getElementById(ic);
                if (!jc)
                    throw Error("CanvasAllocFromElement: bad id " + ic);
                y[tg] = jc.getContext("2d", {
                    alpha: !!ug,
                    willReadFrequently: !1
                });
                break;
            case 54:
                d();
                let vg = d()
                  , wg = d();
                y[vg].createPattern(y[wg].canvas, null);
                break;
            case 55:
                d();
                break;
            case 56:
                let xg = d()
                  , yg = d()
                  , zg = f()
                  , Ag = f()
                  , Bg = f()
                  , Cg = f();
                ra[xg] = y[yg].createLinearGradient(zg, Ag, Bg, Cg);
                break;
            case 57:
                let Dg = d()
                  , Eg = d()
                  , Fg = f()
                  , Gg = f()
                  , Hg = f()
                  , Ig = f()
                  , Jg = f()
                  , Kg = f();
                ra[Dg] = y[Eg].createRadialGradient(Fg, Gg, Hg, Ig, Jg, Kg);
                break;
            case 58:
                let Lg = d()
                  , Mg = d()
                  , Ng = f()
                  , Og = f()
                  , Pg = f();
                ra[Lg] = y[Mg].createConicGradient(Ng, Og, Pg);
                break;
            case 59:
                let kc = d()
                  , lc = f()
                  , sb = c()
                  , tb = c()
                  , ub = c()
                  , mc = c();
                255 == mc ? ra[kc].addColorStop(lc, String.fromCharCode(35, Z(sb >> 4 & 15), Z(sb & 15), Z(tb >> 4 & 15), Z(tb & 15), Z(ub >> 4 & 15), Z(ub & 15))) : ra[kc].addColorStop(lc, "rgba(" + sb + "," + tb + "," + ub + "," + mc / 255 + ")");
                break;
            case 60:
                ra[d()] = null;
                break;
            case 61:
                ka[d()] = new Path2D;
                break;
            case 62:
                ka[d()] = null;
                break;
            case 63:
                let Qg = d()
                  , Rg = f()
                  , Sg = f();
                ka[Qg].moveTo(Rg, Sg);
                break;
            case 64:
                let Tg = d()
                  , Ug = f()
                  , Vg = f();
                ka[Tg].lineTo(Ug, Vg);
                break;
            case 65:
                let Wg = d()
                  , Xg = f()
                  , Yg = f()
                  , Zg = f()
                  , $g = f();
                ka[Wg].rect(Xg, Yg, Zg, $g);
                break;
            case 66:
                let ah = d()
                  , bh = f()
                  , ch = f()
                  , dh = f()
                  , eh = f()
                  , fh = f()
                  , gh = c();
                ka[ah].arc(bh, ch, dh, eh, fh, !!(gh & 1));
                break;
            case 67:
                let hh = d()
                  , ih = f()
                  , jh = f()
                  , kh = f()
                  , lh = f()
                  , mh = f()
                  , nh = f()
                  , oh = f()
                  , ph = c();
                ka[hh].ellipse(ih, jh, kh, lh, mh, nh, oh, !!(ph & 1));
                break;
            case 68:
                let qh = d()
                  , rh = f()
                  , sh = f()
                  , th = f()
                  , uh = f();
                ka[qh].quadraticCurveTo(rh, sh, th, uh);
                break;
            case 69:
                let vh = d()
                  , wh = f()
                  , xh = f()
                  , yh = f()
                  , zh = f()
                  , Ah = f()
                  , Bh = f();
                ka[vh].bezierCurveTo(wh, xh, yh, zh, Ah, Bh);
                break;
            case 70:
                let Ch = d();
                ka[Ch].closePath();
                break;
            case 71:
                let vb = d()
                  , wb = h()
                  , Dh = d()
                  , nc = n(Dh);
                var E = new Image;
                E.onload = function() {
                    Ta();
                    ua[vb] == E && oc(vb, E.width, E.height)
                }
                ;
                E.onerror = function() {
                    console.error("Failed to load image " + wb)
                }
                ;
                if (0 == wb.indexOf("static/")) {
                    var L = "application/octet-binary";
                    60 == nc[0] && (L = "image/svg+xml");
                    E.src = window.URL.createObjectURL(new Blob([nc],{
                        type: L
                    }))
                } else
                    E.src = wb;
                ua[vb] = E;
                break;
            case 72:
                let pc = d()
                  , Ua = ua[pc];
                0 == Ua.src.indexOf("blob:") && window.URL.revokeObjectURL(Ua.src);
                Ua.onload = null;
                Ua.onerror = null;
                ua[pc] = null;
                break;
            default:
                throw Error("Bad cmd " + H + ", last cmd: " + A + ". Data: " + Eh(O.slice(Math.max(q, a - 64), u)));
            }
            A = H
        }
    }
    function Eh(a) {
        let b = "";
        for (let c = 0; c < a.length; c++) {
            let d = a[c];
            0 < c && (b += " ");
            b += String.fromCharCode(Z(d >> 4 & 15), Z(d & 15))
        }
        return b
    }
    function Z(a) {
        switch (a) {
        case 0:
            return 48;
        case 1:
            return 49;
        case 2:
            return 50;
        case 3:
            return 51;
        case 4:
            return 52;
        case 5:
            return 53;
        case 6:
            return 54;
        case 7:
            return 55;
        case 8:
            return 56;
        case 9:
            return 57;
        case 10:
            return 65;
        case 11:
            return 66;
        case 12:
            return 67;
        case 13:
            return 68;
        case 14:
            return 69;
        case 15:
            return 70;
        default:
            return 63
        }
    }
    function qc(a, b) {
        Va.font = "700 " + (2048 * b | 0) / 2048 + "px Game, Microsoft YaHei, sans-serif";
        return Va.measureText(a)
    }
    function Fh(a) {
        return l.locateFile ? l.locateFile(a, va) : va + a
    }
    function ya(a, b, c) {
        var d = b + c;
        for (c = b; a[c] && !(c >= d); )
            ++c;
        if (16 < c - b && a.buffer && rc)
            return rc.decode(a.subarray(b, c));
        for (d = ""; b < c; ) {
            var e = a[b++];
            if (e & 128) {
                var f = a[b++] & 63;
                if (192 == (e & 224))
                    d += String.fromCharCode((e & 31) << 6 | f);
                else {
                    var h = a[b++] & 63;
                    e = 224 == (e & 240) ? (e & 15) << 12 | f << 6 | h : (e & 7) << 18 | f << 12 | h << 6 | a[b++] & 63;
                    65536 > e ? d += String.fromCharCode(e) : (e -= 65536,
                    d += String.fromCharCode(55296 | e >> 10, 56320 | e & 1023))
                }
            } else
                d += String.fromCharCode(e)
        }
        return d
    }
    function x(a, b) {
        return a ? ya(O, a, b) : ""
    }
    function Fa(a, b, c, d) {
        if (!(0 < d))
            return 0;
        var e = c;
        d = c + d - 1;
        for (var f = 0; f < a.length; ++f) {
            var h = a.charCodeAt(f);
            if (55296 <= h && 57343 >= h) {
                var n = a.charCodeAt(++f);
                h = 65536 + ((h & 1023) << 10) | n & 1023
            }
            if (127 >= h) {
                if (c >= d)
                    break;
                b[c++] = h
            } else {
                if (2047 >= h) {
                    if (c + 1 >= d)
                        break;
                    b[c++] = 192 | h >> 6
                } else {
                    if (65535 >= h) {
                        if (c + 2 >= d)
                            break;
                        b[c++] = 224 | h >> 12
                    } else {
                        if (c + 3 >= d)
                            break;
                        b[c++] = 240 | h >> 18;
                        b[c++] = 128 | h >> 12 & 63
                    }
                    b[c++] = 128 | h >> 6 & 63
                }
                b[c++] = 128 | h & 63
            }
        }
        b[c] = 0;
        return c - e
    }
    function Q(a, b, c) {
        return Fa(a, O, b, c)
    }
    function Ga(a) {
        for (var b = 0, c = 0; c < a.length; ++c) {
            var d = a.charCodeAt(c);
            127 >= d ? b++ : 2047 >= d ? b += 2 : 55296 <= d && 57343 >= d ? (b += 4,
            ++c) : b += 3
        }
        return b
    }
    function Wa() {
        wa++;
        l.monitorRunDependencies && l.monitorRunDependencies(wa)
    }
    function za() {
        wa--;
        l.monitorRunDependencies && l.monitorRunDependencies(wa);
        if (0 == wa && (null !== xb && (clearInterval(xb),
        xb = null),
        Ha)) {
            var a = Ha;
            Ha = null;
            a()
        }
    }
    function ia(a) {
        if (l.onAbort)
            l.onAbort(a);
        a = "Aborted(" + a + ")";
        ha(a);
        Aa = !0;
        Xa = 1;
        throw new WebAssembly.RuntimeError(a + ". Build with -sASSERTIONS for more info.");
    }
    function sc(a) {
        return a.startsWith("data:application/octet-stream;base64,")
    }
    function tc(a) {
        try {
            if (a == ma && Ia)
                return new Uint8Array(Ia);
            if (uc)
                return uc(a);
            throw "both async and sync fetching of the wasm failed";
        } catch (b) {
            ia(b)
        }
    }
    function Gh() {
        return Ia || "function" != typeof fetch ? Promise.resolve().then(function() {
            return tc(ma)
        }) : fetch(ma, {
            credentials: "same-origin"
        }).then(function(a) {
            if (!a.ok)
                throw "failed to load wasm binary file at '" + ma + "'";
            return a.arrayBuffer()
        }).catch(function() {
            return tc(ma)
        })
    }
    function vc(a) {
        this.name = "ExitStatus";
        this.message = "Program terminated with exit(" + a + ")";
        this.status = a
    }
    function Hh(a, b, c) {
        a.addEventListener(b, c, {
            once: !0
        })
    }
    function Ih(a, b) {
        b || (b = [document, document.getElementById("canvas")]);
        ["keydown", "mousedown", "touchstart"].forEach(function(c) {
            b.forEach(function(d) {
                d && Hh(d, c, () => {
                    "suspended" === a.state && a.resume()
                }
                )
            })
        })
    }
    function Ya(a) {
        for (; 0 < a.length; )
            a.shift()(l)
    }
    function wc(a) {
        var b = xc();
        a = a();
        yc(b);
        return a
    }
    function X(a) {
        var b = Za[a];
        b || (a >= Za.length && (Za.length = a + 1),
        Za[a] = b = zc.get(a));
        return b
    }
    function yb(a, b, c) {
        a.includes("j") ? (a = l["dynCall_" + a],
        b = c && c.length ? a.apply(null, [b].concat(c)) : a.call(null, b)) : b = X(b).apply(null, c);
        return b
    }
    function Ac(a) {
        if (a instanceof vc || "unwind" == a)
            return Xa;
        zb(1, a)
    }
    function Bc(a, b, c="i8") {
        c.endsWith("*") && (c = "*");
        switch (c) {
        case "i1":
            W[a >> 0] = b;
            break;
        case "i8":
            W[a >> 0] = b;
            break;
        case "i16":
            Ba[a >> 1] = b;
            break;
        case "i32":
            m[a >> 2] = b;
            break;
        case "i64":
            Y = [b >>> 0, (I = b,
            1 <= +Math.abs(I) ? 0 < I ? (Math.min(+Math.floor(I / 4294967296), 4294967295) | 0) >>> 0 : ~~+Math.ceil((I - +(~~I >>> 0)) / 4294967296) >>> 0 : 0)];
            m[a >> 2] = Y[0];
            m[a + 4 >> 2] = Y[1];
            break;
        case "float":
            K[a >> 2] = b;
            break;
        case "double":
            ja[a >> 3] = b;
            break;
        case "*":
            D[a >> 2] = b;
            break;
        default:
            ia("invalid type for setValue: " + c)
        }
    }
    function Cc() {
        if ("object" == typeof crypto && "function" == typeof crypto.getRandomValues) {
            var a = new Uint8Array(1);
            return () => {
                crypto.getRandomValues(a);
                return a[0]
            }
        }
        return () => ia("randomDevice")
    }
    function Ab(a, b, c) {
        c = 0 < c ? c : Ga(a) + 1;
        c = Array(c);
        a = Fa(a, c, 0, c.length);
        b && (c.length = a);
        return c
    }
    function Jh(a, b, c, d) {
        var e = d ? "" : "al " + a;
        Kh(a, f => {
            f || ia('Loading data file "' + a + '" failed (no arrayBuffer).');
            b(new Uint8Array(f));
            e && za(e)
        }
        , () => {
            if (c)
                c();
            else
                throw 'Loading data file "' + a + '" failed.';
        }
        );
        e && Wa(e)
    }
    function Ja(a, b) {
        t.Jg.fj = a;
        t.Jg.gj = b;
        if (!t.Jg.Wh)
            return 1;
        t.Jg.Tj || (t.Jg.Tj = !0);
        if (0 == a)
            t.Jg.Hh = function() {
                var d = Math.max(0, t.Jg.zm + b - Bb()) | 0;
                setTimeout(t.Jg.bj, d)
            }
            ,
            t.Jg.method = "timeout";
        else if (1 == a)
            t.Jg.Hh = function() {
                t.requestAnimationFrame(t.Jg.bj)
            }
            ,
            t.Jg.method = "rAF";
        else if (2 == a) {
            if ("undefined" == typeof setImmediate) {
                var c = [];
                addEventListener("message", d => {
                    if ("setimmediate" === d.data || "setimmediate" === d.data.target)
                        d.stopPropagation(),
                        c.shift()()
                }
                , !0);
                setImmediate = function(d) {
                    c.push(d);
                    postMessage("setimmediate", "*")
                }
            }
            t.Jg.Hh = function() {
                setImmediate(t.Jg.bj)
            }
            ;
            t.Jg.method = "immediate"
        }
        return 0
    }
    function Dc(a) {
        Xa = a;
        if (!Lh) {
            if (l.onExit)
                l.onExit(a);
            Aa = !0
        }
        zb(a, new vc(a))
    }
    function Ec(a) {
        Xa = a;
        Dc(a)
    }
    function Fc(a, b, c, d, e) {
        !t.Jg.Wh || ia("emscripten_set_main_loop: there can only be one main loop function at once: call emscripten_cancel_main_loop to cancel the previous one before setting a new one with different parameters.");
        t.Jg.Wh = a;
        t.Jg.lj = d;
        var f = t.Jg.Vh;
        t.Jg.Tj = !1;
        t.Jg.bj = function() {
            if (!Aa)
                if (0 < t.Jg.Pk.length) {
                    var h = Date.now()
                      , n = t.Jg.Pk.shift();
                    n.Wh(n.lj);
                    if (t.Jg.Sj) {
                        var q = t.Jg.Sj
                          , u = 0 == q % 1 ? q - 1 : Math.floor(q);
                        t.Jg.Sj = n.Om ? u : (8 * q + (u + .5)) / 9
                    }
                    Ka('main loop blocker "' + n.name + '" took ' + (Date.now() - h) + " ms");
                    t.Jg.Gm();
                    f < t.Jg.Vh || setTimeout(t.Jg.bj, 0)
                } else
                    f < t.Jg.Vh || (t.Jg.pj = t.Jg.pj + 1 | 0,
                    1 == t.Jg.fj && 1 < t.Jg.gj && 0 != t.Jg.pj % t.Jg.gj ? t.Jg.Hh() : (0 == t.Jg.fj && (t.Jg.zm = Bb()),
                    t.Jg.sm(a),
                    f < t.Jg.Vh || ("object" == typeof SDL && SDL.audio && SDL.audio.km && SDL.audio.km(),
                    t.Jg.Hh())))
        }
        ;
        e || (b && 0 < b ? Ja(0, 1E3 / b) : Ja(1, 1),
        t.Jg.Hh());
        if (c)
            throw "unwind";
    }
    function $a(a) {
        if (!Aa)
            try {
                a()
            } catch (b) {
                Ac(b)
            }
    }
    function Gc(a, b) {
        return setTimeout(function() {
            $a(a)
        }, b)
    }
    function La(a) {
        La.Vj || (La.Vj = {});
        La.Vj[a] || (La.Vj[a] = 1,
        ha(a))
    }
    function xa(a) {
        var b = Ga(a) + 1
          , c = aa(b);
        c && Fa(a, W, c, b);
        return c
    }
    function Hc(a, b) {
        Cb.length = 0;
        var c;
        for (b >>= 2; c = O[a++]; )
            b += 105 != c & b,
            Cb.push(105 == c ? m[b] : ja[b++ >> 1]),
            ++b;
        return Cb
    }
    function Ic(a, b, c) {
        b = Hc(b, c);
        return Jc[a].apply(null, b)
    }
    function ea(a) {
        a = 2 < a ? x(a) : a;
        return ab[a] || document.querySelector(a)
    }
    function Kc(a) {
        return wc(function() {
            var b = Ca(8)
              , c = b + 4
              , d = Ca(a.id.length + 1);
            Q(a.id, d, a.id.length + 1);
            if (d = ea(d))
                m[b >> 2] = d.width,
                m[c >> 2] = d.height;
            return [m[b >> 2], m[c >> 2]]
        })
    }
    function Lc(a, b, c) {
        a = ea(a);
        if (!a)
            return -4;
        a.width = b;
        a.height = c;
        return 0
    }
    function Mc(a, b, c) {
        a.Nm ? wc(function() {
            var d = Ca(a.id.length + 1);
            Q(a.id, d, a.id.length + 1);
            Lc(d, b, c)
        }) : (a.width = b,
        a.height = c)
    }
    function Mh(a) {
        function b() {
            document.fullscreenElement || document.webkitFullscreenElement || document.msFullscreenElement || (document.removeEventListener("fullscreenchange", b),
            document.removeEventListener("webkitfullscreenchange", b),
            Mc(a, d, e),
            a.style.width = f,
            a.style.height = h,
            a.style.backgroundColor = n,
            q || (document.body.style.backgroundColor = "white"),
            document.body.style.backgroundColor = q,
            a.style.paddingLeft = u,
            a.style.paddingRight = v,
            a.style.paddingTop = A,
            a.style.paddingBottom = C,
            a.style.marginLeft = r,
            a.style.marginRight = E,
            a.style.marginTop = L,
            a.style.marginBottom = H,
            document.body.style.margin = G,
            document.documentElement.style.overflow = ca,
            document.body.scroll = B,
            a.style.Gh = P,
            a.li && a.li.Ch.viewport(0, 0, d, e),
            bb.Li && X(bb.Li)(37, 0, bb.fk))
        }
        var c = Kc(a)
          , d = c[0]
          , e = c[1]
          , f = a.style.width
          , h = a.style.height
          , n = a.style.backgroundColor
          , q = document.body.style.backgroundColor
          , u = a.style.paddingLeft
          , v = a.style.paddingRight
          , A = a.style.paddingTop
          , C = a.style.paddingBottom
          , r = a.style.marginLeft
          , E = a.style.marginRight
          , L = a.style.marginTop
          , H = a.style.marginBottom
          , G = document.body.style.margin
          , ca = document.documentElement.style.overflow
          , B = document.body.scroll
          , P = a.style.Gh;
        document.addEventListener("fullscreenchange", b);
        document.addEventListener("webkitfullscreenchange", b);
        return b
    }
    function Db(a, b, c) {
        a.style.paddingLeft = a.style.paddingRight = c + "px";
        a.style.paddingTop = a.style.paddingBottom = b + "px"
    }
    function cb(a) {
        return 0 > ab.indexOf(a) ? a.getBoundingClientRect() : {
            left: 0,
            top: 0
        }
    }
    function Eb(a, b) {
        if (0 != b.Uj || 0 != b.nj) {
            Mh(a);
            var c = b.xm ? innerWidth : screen.width
              , d = b.xm ? innerHeight : screen.height
              , e = cb(a)
              , f = e.width;
            e = e.height;
            var h = Kc(a)
              , n = h[0];
            h = h[1];
            3 == b.Uj ? (Db(a, (d - e) / 2, (c - f) / 2),
            c = f,
            d = e) : 2 == b.Uj && (c * h < n * d ? (f = h * c / n,
            Db(a, (d - f) / 2, 0),
            d = f) : (f = n * d / h,
            Db(a, 0, (c - f) / 2),
            c = f));
            a.style.backgroundColor || (a.style.backgroundColor = "black");
            document.body.style.backgroundColor || (document.body.style.backgroundColor = "black");
            a.style.width = c + "px";
            a.style.height = d + "px";
            1 == b.Hl && (a.style.Gh = "optimizeSpeed",
            a.style.Gh = "-moz-crisp-edges",
            a.style.Gh = "-o-crisp-edges",
            a.style.Gh = "-webkit-optimize-contrast",
            a.style.Gh = "optimize-contrast",
            a.style.Gh = "crisp-edges",
            a.style.Gh = "pixelated");
            f = 2 == b.nj ? devicePixelRatio : 1;
            0 != b.nj && (c = c * f | 0,
            d = d * f | 0,
            Mc(a, c, d),
            a.li && a.li.Ch.viewport(0, 0, c, d))
        }
        if (a.requestFullscreen)
            a.requestFullscreen();
        else if (a.webkitRequestFullscreen)
            a.webkitRequestFullscreen(Element.ALLOW_KEYBOARD_INPUT);
        else
            return w.fullscreenEnabled() ? -3 : -1;
        bb = b;
        b.Li && X(b.Li)(37, 0, b.fk);
        return 0
    }
    function Fb(a) {
        if (a.requestPointerLock)
            a.requestPointerLock();
        else if (a.aj)
            a.aj();
        else
            return document.body.requestPointerLock || document.body.aj ? -3 : -1;
        return 0
    }
    function Nc(a, b) {
        ja[a >> 3] = b.timestamp;
        for (var c = 0; c < b.axes.length; ++c)
            ja[a + 8 * c + 16 >> 3] = b.axes[c];
        for (c = 0; c < b.buttons.length; ++c)
            ja[a + 8 * c + 528 >> 3] = "object" == typeof b.buttons[c] ? b.buttons[c].value : b.buttons[c];
        for (c = 0; c < b.buttons.length; ++c)
            m[a + 4 * c + 1040 >> 2] = "object" == typeof b.buttons[c] ? b.buttons[c].pressed : 1 == b.buttons[c];
        m[a + 1296 >> 2] = b.connected;
        m[a + 1300 >> 2] = b.index;
        m[a + 8 >> 2] = b.axes.length;
        m[a + 12 >> 2] = b.buttons.length;
        Q(b.id, a + 1304, 64);
        Q(b.mapping, a + 1368, 64)
    }
    function oa(a, b, c, d) {
        for (var e = 0; e < a; e++) {
            var f = k[c]()
              , h = f && p.Xh(d);
            f ? (f.name = h,
            d[h] = f) : p.Ig(1282);
            m[b + 4 * e >> 2] = h
        }
    }
    function Oc(a, b, c, d, e, f, h, n) {
        b = p.Og[b];
        if (a = k[a](b, c))
            d = n && Q(a.name, n, d),
            e && (m[e >> 2] = d),
            f && (m[f >> 2] = a.size),
            h && (m[h >> 2] = a.type)
    }
    function Ma(a, b) {
        D[a >> 2] = b;
        D[a + 4 >> 2] = (b - D[a >> 2]) / 4294967296
    }
    function db(a, b, c) {
        if (b) {
            var d = F;
            switch (a) {
            case 36346:
                d = 1;
                break;
            case 36344:
                0 != c && 1 != c && p.Ig(1280);
                return;
            case 34814:
            case 36345:
                d = 0;
                break;
            case 34466:
                var e = k.getParameter(34467);
                d = e ? e.length : 0;
                break;
            case 33309:
                if (2 > p.Wg.version) {
                    p.Ig(1282);
                    return
                }
                d = 2 * (k.getSupportedExtensions() || []).length;
                break;
            case 33307:
            case 33308:
                if (2 > p.Wg.version) {
                    p.Ig(1280);
                    return
                }
                d = 33307 == a ? 3 : 0
            }
            if (d === F)
                switch (e = k.getParameter(a),
                typeof e) {
                case "number":
                    d = e;
                    break;
                case "boolean":
                    d = e ? 1 : 0;
                    break;
                case "string":
                    p.Ig(1280);
                    return;
                case "object":
                    if (null === e)
                        switch (a) {
                        case 34964:
                        case 35725:
                        case 34965:
                        case 36006:
                        case 36007:
                        case 32873:
                        case 34229:
                        case 36662:
                        case 36663:
                        case 35053:
                        case 35055:
                        case 36010:
                        case 35097:
                        case 35869:
                        case 32874:
                        case 36389:
                        case 35983:
                        case 35368:
                        case 34068:
                            d = 0;
                            break;
                        default:
                            p.Ig(1280);
                            return
                        }
                    else {
                        if (e instanceof Float32Array || e instanceof Uint32Array || e instanceof Int32Array || e instanceof Array) {
                            for (a = 0; a < e.length; ++a)
                                switch (c) {
                                case 0:
                                    m[b + 4 * a >> 2] = e[a];
                                    break;
                                case 2:
                                    K[b + 4 * a >> 2] = e[a];
                                    break;
                                case 4:
                                    W[b + a >> 0] = e[a] ? 1 : 0
                                }
                            return
                        }
                        try {
                            d = e.name | 0
                        } catch (f) {
                            p.Ig(1280);
                            ha("GL_INVALID_ENUM in glGet" + c + "v: Unknown object returned from WebGL getParameter(" + a + ")! (error: " + f + ")");
                            return
                        }
                    }
                    break;
                default:
                    p.Ig(1280);
                    ha("GL_INVALID_ENUM in glGet" + c + "v: Native code calling glGet" + c + "v(" + a + ") and it returns " + e + " of type " + typeof e + "!");
                    return
                }
            switch (c) {
            case 1:
                Ma(b, d);
                break;
            case 0:
                m[b >> 2] = d;
                break;
            case 2:
                K[b >> 2] = d;
                break;
            case 4:
                W[b >> 0] = d ? 1 : 0
            }
        } else
            p.Ig(1281)
    }
    function Pc(a, b, c, d) {
        if (c) {
            b = k.getIndexedParameter(a, b);
            switch (typeof b) {
            case "boolean":
                a = b ? 1 : 0;
                break;
            case "number":
                a = b;
                break;
            case "object":
                if (null === b)
                    switch (a) {
                    case 35983:
                    case 35368:
                        a = 0;
                        break;
                    default:
                        p.Ig(1280);
                        return
                    }
                else if (b instanceof WebGLBuffer)
                    a = b.name | 0;
                else {
                    p.Ig(1280);
                    return
                }
                break;
            default:
                p.Ig(1280);
                return
            }
            switch (d) {
            case 1:
                Ma(c, a);
                break;
            case 0:
                m[c >> 2] = a;
                break;
            case 2:
                K[c >> 2] = a;
                break;
            case 4:
                W[c >> 0] = a ? 1 : 0;
                break;
            default:
                throw "internal emscriptenWebGLGetIndexed() error, bad type: " + d;
            }
        } else
            p.Ig(1281)
    }
    function Na(a) {
        var b = Ga(a) + 1
          , c = aa(b);
        Q(a, c, b);
        return c
    }
    function Qc(a) {
        return "]" == a.slice(-1) && a.lastIndexOf("[")
    }
    function Rc(a) {
        var b = a.Hi, c = a.al, d;
        if (!b)
            for (a.Hi = b = {},
            a.$k = {},
            d = 0; d < k.getProgramParameter(a, 35718); ++d) {
                var e = k.getActiveUniform(a, d);
                var f = e.name;
                e = e.size;
                var h = Qc(f);
                h = 0 < h ? f.slice(0, h) : f;
                var n = a.Zj;
                a.Zj += e;
                c[h] = [e, n];
                for (f = 0; f < e; ++f)
                    b[n] = f,
                    a.$k[n++] = h
            }
    }
    function M(a) {
        var b = k.tl;
        if (b) {
            var c = b.Hi[a];
            "number" == typeof c && (b.Hi[a] = c = k.getUniformLocation(b, b.$k[a] + (0 < c ? "[" + c + "]" : "")));
            return c
        }
        p.Ig(1282)
    }
    function Gb(a, b, c, d) {
        if (c)
            if (a = p.Og[a],
            Rc(a),
            a = k.getUniform(a, M(b)),
            "number" == typeof a || "boolean" == typeof a)
                switch (d) {
                case 0:
                    m[c >> 2] = a;
                    break;
                case 2:
                    K[c >> 2] = a
                }
            else
                for (b = 0; b < a.length; b++)
                    switch (d) {
                    case 0:
                        m[c + 4 * b >> 2] = a[b];
                        break;
                    case 2:
                        K[c + 4 * b >> 2] = a[b]
                    }
        else
            p.Ig(1281)
    }
    function eb(a, b, c, d) {
        if (c)
            if (a = k.getVertexAttrib(a, b),
            34975 == b)
                m[c >> 2] = a && a.name;
            else if ("number" == typeof a || "boolean" == typeof a)
                switch (d) {
                case 0:
                    m[c >> 2] = a;
                    break;
                case 2:
                    K[c >> 2] = a;
                    break;
                case 5:
                    m[c >> 2] = Math.fround(a)
                }
            else
                for (b = 0; b < a.length; b++)
                    switch (d) {
                    case 0:
                        m[c + 4 * b >> 2] = a[b];
                        break;
                    case 2:
                        K[c + 4 * b >> 2] = a[b];
                        break;
                    case 5:
                        m[c + 4 * b >> 2] = Math.fround(a[b])
                    }
        else
            p.Ig(1281)
    }
    function Oa(a) {
        a -= 5120;
        return 0 == a ? W : 1 == a ? O : 2 == a ? Ba : 4 == a ? m : 6 == a ? K : 5 == a || 28922 == a || 28520 == a || 30779 == a || 30782 == a ? D : T
    }
    function Pa(a) {
        return 31 - Math.clz32(a.BYTES_PER_ELEMENT)
    }
    function Nh(a, b) {
        if (!w.fullscreenEnabled())
            return -1;
        a = ea(a);
        return a ? a.requestFullscreen || a.webkitRequestFullscreen ? w.mj() ? Eb(a, b) : b.zl ? (w.nk(Eb, 1, [a, b]),
        1) : -2 : -3 : -4
    }
    function Oh(a, b, c, d, e, f) {
        a = {
            target: ea(a),
            Xg: f,
            gh: d,
            jh: function(h) {
                h = h || event;
                var n = X(d)(e, 0, b);
                n && (n = x(n));
                if (n)
                    return h.preventDefault(),
                    h.returnValue = n
            },
            fh: c
        };
        w.lh(a)
    }
    function Sc(a, b, c, d, e, f) {
        w.uk || (w.uk = aa(256));
        a = {
            target: ea(a),
            Xg: f,
            gh: d,
            jh: function(h) {
                h = h || event;
                var n = h.target.id ? h.target.id : ""
                  , q = w.uk;
                Q(w.zj(h.target), q + 0, 128);
                Q(n, q + 128, 128);
                X(d)(e, q, b) && h.preventDefault()
            },
            fh: c
        };
        w.lh(a)
    }
    function Tc(a, b, c, d, e, f) {
        w.vk || (w.vk = aa(280));
        w.lh({
            target: a,
            Xg: f,
            gh: d,
            jh: function(h) {
                h = h || event;
                var n = w.vk
                  , q = document.fullscreenElement || document.mozFullScreenElement || document.webkitFullscreenElement || document.msFullscreenElement
                  , u = !!q;
                m[n >> 2] = u;
                m[n + 4 >> 2] = w.fullscreenEnabled();
                var v = u ? q : w.jm
                  , A = v && v.id ? v.id : "";
                Q(w.zj(v), n + 8, 128);
                Q(A, n + 136, 128);
                m[n + 264 >> 2] = v ? v.clientWidth : 0;
                m[n + 268 >> 2] = v ? v.clientHeight : 0;
                m[n + 272 >> 2] = screen.width;
                m[n + 276 >> 2] = screen.height;
                u && (w.jm = q);
                X(d)(e, n, b) && h.preventDefault()
            },
            fh: c
        })
    }
    function Uc(a, b, c, d, e, f) {
        w.xk || (w.xk = aa(1432));
        a = {
            target: ea(a),
            ni: !0,
            Xg: f,
            gh: d,
            jh: function(h) {
                h = h || event;
                var n = w.xk;
                Nc(n, h.gamepad);
                X(d)(e, n, b) && h.preventDefault()
            },
            fh: c
        };
        w.lh(a)
    }
    function Hb(a, b, c, d, e, f) {
        w.Gk || (w.Gk = aa(176));
        a = {
            target: ea(a),
            ni: !0,
            Xg: f,
            gh: d,
            jh: function(h) {
                var n = w.Gk;
                ja[n >> 3] = h.timeStamp;
                var q = n >> 2;
                m[q + 2] = h.location;
                m[q + 3] = h.ctrlKey;
                m[q + 4] = h.shiftKey;
                m[q + 5] = h.altKey;
                m[q + 6] = h.metaKey;
                m[q + 7] = h.repeat;
                m[q + 8] = h.charCode;
                m[q + 9] = h.keyCode;
                m[q + 10] = h.which;
                Q(h.key || "", n + 44, 32);
                Q(h.code || "", n + 76, 32);
                Q(h.char || "", n + 108, 32);
                Q(h.locale || "", n + 140, 32);
                X(d)(e, n, b) && h.preventDefault()
            },
            fh: c
        };
        w.lh(a)
    }
    function Vc(a, b, c) {
        ja[a >> 3] = b.timeStamp;
        a >>= 2;
        m[a + 2] = b.screenX;
        m[a + 3] = b.screenY;
        m[a + 4] = b.clientX;
        m[a + 5] = b.clientY;
        m[a + 6] = b.ctrlKey;
        m[a + 7] = b.shiftKey;
        m[a + 8] = b.altKey;
        m[a + 9] = b.metaKey;
        Ba[2 * a + 20] = b.button;
        Ba[2 * a + 21] = b.buttons;
        m[a + 11] = b.movementX;
        m[a + 12] = b.movementY;
        c = cb(c);
        m[a + 13] = b.clientX - c.left;
        m[a + 14] = b.clientY - c.top
    }
    function Qa(a, b, c, d, e, f) {
        w.Lj || (w.Lj = aa(72));
        a = ea(a);
        w.lh({
            target: a,
            ni: "mousemove" != f && "mouseenter" != f && "mouseleave" != f,
            Xg: f,
            gh: d,
            jh: function(h) {
                h = h || event;
                Vc(w.Lj, h, a);
                X(d)(e, w.Lj, b) && h.preventDefault()
            },
            fh: c
        })
    }
    function fb(a, b, c, d, e, f) {
        w.Nk || (w.Nk = aa(260));
        w.lh({
            target: a,
            Xg: f,
            gh: d,
            jh: function(h) {
                h = h || event;
                var n = w.Nk
                  , q = document.pointerLockElement || document.nn || document.Jn || document.pn;
                m[n >> 2] = !!q;
                var u = q && q.id ? q.id : "";
                Q(w.zj(q), n + 4, 128);
                Q(u, n + 132, 128);
                X(d)(e, n, b) && h.preventDefault()
            },
            fh: c
        })
    }
    function Ph(a, b, c, d, e, f) {
        w.Zk || (w.Zk = aa(36));
        a = ea(a);
        w.lh({
            target: a,
            Xg: f,
            gh: d,
            jh: function(h) {
                h = h || event;
                if (h.target == a) {
                    var n = document.body;
                    if (n) {
                        var q = w.Zk;
                        m[q >> 2] = h.detail;
                        m[q + 4 >> 2] = n.clientWidth;
                        m[q + 8 >> 2] = n.clientHeight;
                        m[q + 12 >> 2] = innerWidth;
                        m[q + 16 >> 2] = innerHeight;
                        m[q + 20 >> 2] = outerWidth;
                        m[q + 24 >> 2] = outerHeight;
                        m[q + 28 >> 2] = pageXOffset;
                        m[q + 32 >> 2] = pageYOffset;
                        X(d)(e, q, b) && h.preventDefault()
                    }
                }
            },
            fh: c
        })
    }
    function gb(a, b, c, d, e, f) {
        w.Xk || (w.Xk = aa(1696));
        a = ea(a);
        w.lh({
            target: a,
            ni: "touchstart" == f || "touchend" == f,
            Xg: f,
            gh: d,
            jh: function(h) {
                for (var n, q = {}, u = h.touches, v = 0; v < u.length; ++v)
                    n = u[v],
                    n.Ek = n.Mk = 0,
                    q[n.identifier] = n;
                for (v = 0; v < h.changedTouches.length; ++v)
                    n = h.changedTouches[v],
                    n.Ek = 1,
                    q[n.identifier] = n;
                for (v = 0; v < h.targetTouches.length; ++v)
                    q[h.targetTouches[v].identifier].Mk = 1;
                u = w.Xk;
                ja[u >> 3] = h.timeStamp;
                var A = u >> 2;
                m[A + 3] = h.ctrlKey;
                m[A + 4] = h.shiftKey;
                m[A + 5] = h.altKey;
                m[A + 6] = h.metaKey;
                A += 7;
                var C = cb(a)
                  , r = 0;
                for (v in q)
                    if (n = q[v],
                    m[A + 0] = n.identifier,
                    m[A + 1] = n.screenX,
                    m[A + 2] = n.screenY,
                    m[A + 3] = n.clientX,
                    m[A + 4] = n.clientY,
                    m[A + 5] = n.pageX,
                    m[A + 6] = n.pageY,
                    m[A + 7] = n.Ek,
                    m[A + 8] = n.Mk,
                    m[A + 9] = n.clientX - C.left,
                    m[A + 10] = n.clientY - C.top,
                    A += 13,
                    31 < ++r)
                        break;
                m[u + 8 >> 2] = r;
                X(d)(e, u, b) && h.preventDefault()
            },
            fh: c
        })
    }
    function Qh(a, b, c, d, e, f) {
        w.bl || (w.bl = aa(8));
        w.lh({
            target: a,
            Xg: f,
            gh: d,
            jh: function(h) {
                h = h || event;
                var n = w.bl
                  , q = ["hidden", "visible", "prerender", "unloaded"].indexOf(document.visibilityState);
                m[n >> 2] = document.hidden;
                m[n + 4 >> 2] = q;
                X(d)(e, n, b) && h.preventDefault()
            },
            fh: c
        })
    }
    function Rh(a, b, c, d, e, f) {
        w.cl || (w.cl = aa(104));
        w.lh({
            target: a,
            ni: !0,
            Xg: f,
            gh: d,
            jh: function(h) {
                h = h || event;
                var n = w.cl;
                Vc(n, h, a);
                ja[n + 72 >> 3] = h.deltaX;
                ja[n + 80 >> 3] = h.deltaY;
                ja[n + 88 >> 3] = h.deltaZ;
                m[n + 96 >> 2] = h.deltaMode;
                X(d)(e, n, b) && h.preventDefault()
            },
            fh: c
        })
    }
    function Ib(a, b, c, d, e) {
        function f(P) {
            var V = 0
              , fa = 0;
            P && (fa = B.response ? B.response.byteLength : 0,
            V = aa(fa),
            O.set(new Uint8Array(B.response), V));
            D[a + 12 >> 2] = V;
            S.bh(a + 16, fa)
        }
        var h = D[a + 8 >> 2];
        if (h) {
            var n = window.__worldLocal.http(x(h))
              , q = a + 112
              , u = x(q);
            u || (u = "GET");
            var v = D[q + 52 >> 2]
              , A = D[q + 56 >> 2]
              , C = !!D[q + 60 >> 2]
              , r = D[q + 68 >> 2]
              , E = D[q + 72 >> 2];
            h = D[q + 76 >> 2];
            var L = D[q + 80 >> 2]
              , H = D[q + 84 >> 2];
            q = D[q + 88 >> 2];
            var G = !!(v & 1)
              , ca = !!(v & 2);
            v = !!(v & 64);
            r = r ? x(r) : F;
            E = E ? x(E) : F;
            var B = new XMLHttpRequest;
            B.withCredentials = C;
            B.open(u, n, !v, r, E);
            v || (B.timeout = A);
            B.Hn = n;
            B.responseType = "arraybuffer";
            L && (n = x(L),
            B.overrideMimeType(n));
            if (h)
                for (; ; ) {
                    u = D[h >> 2];
                    if (!u)
                        break;
                    n = D[h + 4 >> 2];
                    if (!n)
                        break;
                    h += 8;
                    u = x(u);
                    n = x(n);
                    B.setRequestHeader(u, n)
                }
            S.ak.push(B);
            D[a + 0 >> 2] = S.ak.length;
            h = H && q ? O.slice(H, H + q) : null;
            B.onload = P => {
                f(G && !ca);
                var V = B.response ? B.response.byteLength : 0;
                S.bh(a + 24, 0);
                V && S.bh(a + 32, V);
                T[a + 40 >> 1] = B.readyState;
                T[a + 42 >> 1] = B.status;
                B.statusText && Q(B.statusText, a + 44, 64);
                200 <= B.status && 300 > B.status ? b && b(a, B, P) : c && c(a, B, P)
            }
            ;
            B.onerror = P => {
                f(G);
                var V = B.status;
                S.bh(a + 24, 0);
                S.bh(a + 32, B.response ? B.response.byteLength : 0);
                T[a + 40 >> 1] = B.readyState;
                T[a + 42 >> 1] = V;
                c && c(a, B, P)
            }
            ;
            B.ontimeout = P => {
                c && c(a, B, P)
            }
            ;
            B.onprogress = P => {
                var V = G && ca && B.response ? B.response.byteLength : 0
                  , fa = 0;
                G && ca && (fa = aa(V),
                O.set(new Uint8Array(B.response), fa));
                D[a + 12 >> 2] = fa;
                S.bh(a + 16, V);
                S.bh(a + 24, P.loaded - V);
                S.bh(a + 32, P.total);
                T[a + 40 >> 1] = B.readyState;
                3 <= B.readyState && 0 === B.status && 0 < P.loaded && (B.status = 200);
                T[a + 42 >> 1] = B.status;
                B.statusText && Q(B.statusText, a + 44, 64);
                d && d(a, B, P);
                fa && pa(fa)
            }
            ;
            B.onreadystatechange = P => {
                T[a + 40 >> 1] = B.readyState;
                2 <= B.readyState && (T[a + 42 >> 1] = B.status);
                e && e(a, B, P)
            }
            ;
            try {
                B.send(h)
            } catch (P) {
                c && c(a, B, P)
            }
        } else
            c(a, 0, "no url specified!")
    }
    function Wc(a, b, c, d, e) {
        if (a) {
            var f = D[b + 112 + 64 >> 2];
            f || (f = D[b + 8 >> 2]);
            var h = x(f);
            try {
                var n = a.transaction(["FILES"], "readwrite").objectStore("FILES").put(c, h);
                n.onsuccess = () => {
                    T[b + 40 >> 1] = 4;
                    T[b + 42 >> 1] = 200;
                    Q("OK", b + 44, 64);
                    d(b, 0, h)
                }
                ;
                n.onerror = q => {
                    T[b + 40 >> 1] = 4;
                    T[b + 42 >> 1] = 413;
                    Q("Payload Too Large", b + 44, 64);
                    e(b, 0, q)
                }
            } catch (q) {
                e(b, 0, q)
            }
        } else
            e(b, 0, "IndexedDB not available!")
    }
    function Sh(a, b, c, d) {
        if (a) {
            var e = D[b + 112 + 64 >> 2];
            e || (e = D[b + 8 >> 2]);
            e = x(e);
            try {
                var f = a.transaction(["FILES"], "readonly").objectStore("FILES").get(e);
                f.onsuccess = h => {
                    if (h.target.result) {
                        h = h.target.result;
                        var n = h.byteLength || h.length
                          , q = aa(n);
                        O.set(new Uint8Array(h), q);
                        D[b + 12 >> 2] = q;
                        S.bh(b + 16, n);
                        S.bh(b + 24, 0);
                        S.bh(b + 32, n);
                        T[b + 40 >> 1] = 4;
                        T[b + 42 >> 1] = 200;
                        Q("OK", b + 44, 64);
                        c(b, 0, h)
                    } else
                        T[b + 40 >> 1] = 4,
                        T[b + 42 >> 1] = 404,
                        Q("Not Found", b + 44, 64),
                        d(b, 0, "no data")
                }
                ;
                f.onerror = h => {
                    T[b + 40 >> 1] = 4;
                    T[b + 42 >> 1] = 404;
                    Q("Not Found", b + 44, 64);
                    d(b, 0, h)
                }
            } catch (h) {
                d(b, 0, h)
            }
        } else
            d(b, 0, "IndexedDB not available!")
    }
    function Th(a, b, c, d) {
        if (a) {
            var e = D[b + 112 + 64 >> 2];
            e || (e = D[b + 8 >> 2]);
            e = x(e);
            try {
                var f = a.transaction(["FILES"], "readwrite").objectStore("FILES").delete(e);
                f.onsuccess = h => {
                    h = h.target.result;
                    D[b + 12 >> 2] = 0;
                    S.bh(b + 16, 0);
                    S.bh(b + 24, 0);
                    S.bh(b + 32, 0);
                    T[b + 40 >> 1] = 4;
                    T[b + 42 >> 1] = 200;
                    Q("OK", b + 44, 64);
                    c(b, 0, h)
                }
                ;
                f.onerror = h => {
                    T[b + 40 >> 1] = 4;
                    T[b + 42 >> 1] = 404;
                    Q("Not Found", b + 44, 64);
                    d(b, 0, h)
                }
            } catch (h) {
                d(b, 0, h)
            }
        } else
            d(b, 0, "IndexedDB not available!")
    }
    function Ra() {
        if (!Ra.Vk) {
            var a = {
                USER: "web_user",
                LOGNAME: "web_user",
                PATH: "/",
                PWD: "/",
                HOME: "/home/web_user",
                LANG: ("object" == typeof navigator && navigator.languages && navigator.languages[0] || "C").replace("-", "_") + ".UTF-8",
                _: Jb || "./this.program"
            }, b;
            for (b in Kb)
                Kb[b] === F ? delete a[b] : a[b] = Kb[b];
            var c = [];
            for (b in a)
                c.push(b + "=" + a[b]);
            Ra.Vk = c
        }
        return Ra.Vk
    }
    function hb(a, b) {
        hb.Qk || (hb.Qk = Cc());
        for (var c = 0; c < b; c++)
            W[a + c >> 0] = hb.Qk();
        return 0
    }
    function ib(a) {
        return 0 === a % 4 && (0 !== a % 100 || 0 === a % 400)
    }
    function Uh(a, b, c, d) {
        function e(r, E, L) {
            for (r = "number" == typeof r ? r.toString() : r || ""; r.length < E; )
                r = L[0] + r;
            return r
        }
        function f(r, E) {
            return e(r, E, "0")
        }
        function h(r, E) {
            function L(G) {
                return 0 > G ? -1 : 0 < G ? 1 : 0
            }
            var H;
            0 === (H = L(r.getFullYear() - E.getFullYear())) && 0 === (H = L(r.getMonth() - E.getMonth())) && (H = L(r.getDate() - E.getDate()));
            return H
        }
        function n(r) {
            switch (r.getDay()) {
            case 0:
                return new Date(r.getFullYear() - 1,11,29);
            case 1:
                return r;
            case 2:
                return new Date(r.getFullYear(),0,3);
            case 3:
                return new Date(r.getFullYear(),0,2);
            case 4:
                return new Date(r.getFullYear(),0,1);
            case 5:
                return new Date(r.getFullYear() - 1,11,31);
            case 6:
                return new Date(r.getFullYear() - 1,11,30)
            }
        }
        function q(r) {
            var E = r.Th;
            for (r = new Date((new Date(r.Uh + 1900,0,1)).getTime()); 0 < E; ) {
                var L = ib(r.getFullYear())
                  , H = r.getMonth();
                L = (L ? Xc : Yc)[H];
                if (E > L - r.getDate())
                    E -= L - r.getDate() + 1,
                    r.setDate(1),
                    11 > H ? r.setMonth(H + 1) : (r.setMonth(0),
                    r.setFullYear(r.getFullYear() + 1));
                else {
                    r.setDate(r.getDate() + E);
                    break
                }
            }
            H = new Date(r.getFullYear() + 1,0,4);
            E = n(new Date(r.getFullYear(),0,4));
            H = n(H);
            return 0 >= h(E, r) ? 0 >= h(H, r) ? r.getFullYear() + 1 : r.getFullYear() : r.getFullYear() - 1
        }
        var u = m[d + 40 >> 2];
        d = {
            Cm: m[d >> 2],
            Bm: m[d + 4 >> 2],
            hj: m[d + 8 >> 2],
            Yj: m[d + 12 >> 2],
            ij: m[d + 16 >> 2],
            Uh: m[d + 20 >> 2],
            wh: m[d + 24 >> 2],
            Th: m[d + 28 >> 2],
            En: m[d + 32 >> 2],
            Am: m[d + 36 >> 2],
            Dm: u ? x(u) : ""
        };
        c = x(c);
        u = {
            "%c": "%a %b %d %H:%M:%S %Y",
            "%D": "%m/%d/%y",
            "%F": "%Y-%m-%d",
            "%h": "%b",
            "%r": "%I:%M:%S %p",
            "%R": "%H:%M",
            "%T": "%H:%M:%S",
            "%x": "%m/%d/%y",
            "%X": "%H:%M:%S",
            "%Ec": "%c",
            "%EC": "%C",
            "%Ex": "%m/%d/%y",
            "%EX": "%H:%M:%S",
            "%Ey": "%y",
            "%EY": "%Y",
            "%Od": "%d",
            "%Oe": "%e",
            "%OH": "%H",
            "%OI": "%I",
            "%Om": "%m",
            "%OM": "%M",
            "%OS": "%S",
            "%Ou": "%u",
            "%OU": "%U",
            "%OV": "%V",
            "%Ow": "%w",
            "%OW": "%W",
            "%Oy": "%y"
        };
        for (var v in u)
            c = c.replace(new RegExp(v,"g"), u[v]);
        var A = "Sunday Monday Tuesday Wednesday Thursday Friday Saturday".split(" ")
          , C = "January February March April May June July August September October November December".split(" ");
        u = {
            "%a": function(r) {
                return A[r.wh].substring(0, 3)
            },
            "%A": function(r) {
                return A[r.wh]
            },
            "%b": function(r) {
                return C[r.ij].substring(0, 3)
            },
            "%B": function(r) {
                return C[r.ij]
            },
            "%C": function(r) {
                return f((r.Uh + 1900) / 100 | 0, 2)
            },
            "%d": function(r) {
                return f(r.Yj, 2)
            },
            "%e": function(r) {
                return e(r.Yj, 2, " ")
            },
            "%g": function(r) {
                return q(r).toString().substring(2)
            },
            "%G": function(r) {
                return q(r)
            },
            "%H": function(r) {
                return f(r.hj, 2)
            },
            "%I": function(r) {
                r = r.hj;
                0 == r ? r = 12 : 12 < r && (r -= 12);
                return f(r, 2)
            },
            "%j": function(r) {
                for (var E = r.Yj, L = ib(r.Uh + 1900) ? Xc : Yc, H = 0, G = 0; G <= r.ij - 1; H += L[G++])
                    ;
                return f(E + H, 3)
            },
            "%m": function(r) {
                return f(r.ij + 1, 2)
            },
            "%M": function(r) {
                return f(r.Bm, 2)
            },
            "%n": function() {
                return "\n"
            },
            "%p": function(r) {
                return 0 <= r.hj && 12 > r.hj ? "AM" : "PM"
            },
            "%S": function(r) {
                return f(r.Cm, 2)
            },
            "%t": function() {
                return "\t"
            },
            "%u": function(r) {
                return r.wh || 7
            },
            "%U": function(r) {
                return f(Math.floor((r.Th + 7 - r.wh) / 7), 2)
            },
            "%V": function(r) {
                var E = Math.floor((r.Th + 7 - (r.wh + 6) % 7) / 7);
                2 >= (r.wh + 371 - r.Th - 2) % 7 && E++;
                if (E)
                    53 == E && (L = (r.wh + 371 - r.Th) % 7,
                    4 == L || 3 == L && ib(r.Uh) || (E = 1));
                else {
                    E = 52;
                    var L = (r.wh + 7 - r.Th - 1) % 7;
                    (4 == L || 5 == L && ib(r.Uh % 400 - 1)) && E++
                }
                return f(E, 2)
            },
            "%w": function(r) {
                return r.wh
            },
            "%W": function(r) {
                return f(Math.floor((r.Th + 7 - (r.wh + 6) % 7) / 7), 2)
            },
            "%y": function(r) {
                return (r.Uh + 1900).toString().substring(2)
            },
            "%Y": function(r) {
                return r.Uh + 1900
            },
            "%z": function(r) {
                r = r.Am;
                var E = 0 <= r;
                r = Math.abs(r) / 60;
                return (E ? "+" : "-") + String("0000" + (r / 60 * 100 + r % 60)).slice(-4)
            },
            "%Z": function(r) {
                return r.Dm
            },
            "%%": function() {
                return "%"
            }
        };
        c = c.replace(/%%/g, "\x00\x00");
        for (v in u)
            c.includes(v) && (c = c.replace(new RegExp(v,"g"), u[v](d)));
        c = c.replace(/\0\0/g, "%");
        v = Ab(c, !1);
        if (v.length > b)
            return 0;
        W.set(v, a);
        return v.length - 1
    }
    function Vh(a) {
        var b = l._main;
        a = a || [];
        a.unshift(Jb);
        var c = a.length
          , d = Ca(4 * (c + 1))
          , e = d >> 2;
        a.forEach(h => {
            var n = m
              , q = e++
              , u = Ga(h) + 1
              , v = Ca(u);
            Fa(h, W, v, u);
            n[q] = v
        }
        );
        m[e] = 0;
        try {
            var f = b(c, d);
            Ec(f, !0);
            return f
        } catch (h) {
            return Ac(h)
        }
    }
    function Zc(a) {
        function b() {
            if (!jb && (jb = !0,
            l.calledRun = !0,
            !Aa)) {
                l.noFSInit || g.zh.Dj || g.zh();
                g.Dk = !1;
                sa.zh();
                Ya($c);
                Ya(Wh);
                if (l.onRuntimeInitialized)
                    l.onRuntimeInitialized();
                ad && Vh(a);
                if (l.postRun)
                    for ("function" == typeof l.postRun && (l.postRun = [l.postRun]); l.postRun.length; )
                        bd.unshift(l.postRun.shift());
                Ya(bd)
            }
        }
        a = a || cd;
        if (!(0 < wa)) {
            if (l.preRun)
                for ("function" == typeof l.preRun && (l.preRun = [l.preRun]); l.preRun.length; )
                    dd.unshift(l.preRun.shift());
            Ya(dd);
            0 < wa || (l.setStatus ? (l.setStatus("Running..."),
            setTimeout(function() {
                setTimeout(function() {
                    l.setStatus("")
                }, 1);
                b()
            }, 1)) : b())
        }
    }
    var na = []
      , la = []
      , Lb = []
      , kb = []
      , Mb = []
      , Vb = new TextDecoder("utf8")
      , mb = 0
      , Xh = function() {}
    .toString;
    "undefined" != typeof window && (document.addEventListener("paste", function(a) {
        var b = !0;
        a.target && "textInput" == a.target.className && (b = !1);
        if (b) {
            a.preventDefault();
            try {
                var c = R(a.clipboardData.getData("text/plain"))
            } catch (d) {
                return
            }
            ed(c);
            pa(c)
        }
    }, {
        capture: !0
    }),
    window.onbeforeunload = function() {
        if (fd())
            return "Are you sure you want to leave?"
    }
    ,
    window.addEventListener("blur", function() {
        Nb()
    }),
    document.addEventListener("visibilitychange", function() {
        ("hidden" === document.visibilityState || document.hidden) && Nb()
    }),
    window.addEventListener("mousedown", function(a) {
        a.preventDefault = function() {}
    }, {
        capture: !0
    }),
    window.addEventListener("dragstart", function(a) {
        a.preventDefault()
    }, {
        capture: !0
    }),
    window.addEventListener("selectstart", function(a) {
        var b = !0;
        a.target && "textInput" == a.target.className && (b = !1);
        b || (a.preventDefault = function() {}
        );
        a.preventDefault()
    }, {
        capture: !0
    }),
    window.addEventListener("keydown", function(a) {
        var b = !0
          , c = a.keyCode;
        a.target && "textInput" == a.target.className && (b = !1);
        if (122 == c || 123 == c)
            b = !1;
        (a.ctrlKey || a.metaKey) && 88 == c && (b = !1);
        (a.ctrlKey || a.metaKey) && 67 == c && (b = !1);
        (a.ctrlKey || a.metaKey) && 86 == c && (b = !1);
        9 == c && a.preventDefault();
        b ? a.preventDefault() : a.preventDefault = function() {}
    }, {
        capture: !0
    }),
    window.addEventListener("keypress", function(a) {
        var b = !0;
        a.target && "textInput" == a.target.className && (b = !1);
        b || (a.preventDefault = function() {}
        )
    }, {
        capture: !0
    }),
    document.addEventListener("copy", function(a) {
        var b = !0;
        a.target && "textInput" == a.target.className && (b = !1);
        b && (a.preventDefault(),
        b = gd()) && (a.clipboardData.setData("text/plain", x(b)),
        pa(b))
    }, {
        capture: !0
    }),
    document.addEventListener("cut", function(a) {
        var b = !0;
        a.target && "textInput" == a.target.className && (b = !1);
        b && (a.preventDefault(),
        b = hd()) && (a.clipboardData.setData("text/plain", x(b)),
        pa(b))
    }, {
        capture: !0
    }),
    window.addEventListener("wheel", function(a) {
        var b = !1;
        a.wheelDeltaY ? a.wheelDeltaY === -3 * a.deltaY && (b = !0) : 0 === a.deltaMode && (b = !0);
        var c = a.deltaY / 175;
        b && (c *= 3);
        0 != a.deltaMode && (1 == a.deltaMode ? c /= 18 : 2 == a.deltaMode && (c /= 1E3));
        jd(c)
    }),
    window.cp6 = window.cp6 || {},
    window.cp6.disconnect = function() {
        kd()
    }
    ,
    window.cp6.forceServerID = function(a) {
        (a = R(a)) && ld(a);
        pa(a)
    }
    ,
    window.cp6.simulateContextLoss = function() {
        md()
    }
    );
    l = l || {};
    var y = []
      , ka = []
      , ra = []
      , ua = []
      , kg = []
      , rb = [0, 0];
    const Ea = [0, 0, 0, 0];
    var Va = "undefined" != typeof OffscreenCanvas ? (new OffscreenCanvas(1,1)).getContext("2d") : document.createElement("canvas").getContext("2d");
    Va.canvas.width = 1;
    Va.canvas.height = 1;
    var Ob = {}
      , lb = {};
    "undefined" != typeof window && window.addEventListener("beforeunload", function() {
        for (var a in lb) {
            var b = a;
            if (Ob[b]) {
                try {
                    Ob[b].close()
                } catch (c) {
                    console.error(c)
                }
                delete Ob[b]
            }
            if (lb[b]) {
                try {
                    lb[b].close()
                } catch (c) {
                    console.error(c)
                }
                delete lb[b]
            }
            nd(b, 0)
        }
    });
    var od = Object.assign({}, l), cd = [], Jb = "./this.program", zb = (a, b) => {
        throw b;
    }
    , va = "", uc;
    "undefined" != typeof document && document.currentScript && (va = document.currentScript.src);
    va = 0 !== va.indexOf("blob:") ? va.substr(0, va.replace(/[?#].*/, "").lastIndexOf("/") + 1) : "";
    var pd = a => {
        var b = new XMLHttpRequest;
        b.open("GET", a, !1);
        b.send(null);
        return b.responseText
    }
    ;
    var Kh = (a, b, c) => {
        var d = new XMLHttpRequest;
        d.open("GET", a, !0);
        d.responseType = "arraybuffer";
        d.onload = () => {
            200 == d.status || 0 == d.status && d.response ? b(d.response) : c()
        }
        ;
        d.onerror = c;
        d.send(null)
    }
    ;
    var Yh = a => document.title = a;
    var Ka = l.print || console.log.bind(console)
      , ha = l.printErr || console.warn.bind(console);
    Object.assign(l, od);
    od = null;
    l.arguments && (cd = l.arguments);
    l.thisProgram && (Jb = l.thisProgram);
    l.quit && (zb = l.quit);
    var Ia;
    l.wasmBinary && (Ia = l.wasmBinary);
    var Lh = l.noExitRuntime || !0;
    "object" != typeof WebAssembly && ia("no native wasm support detected");
    var qd, Aa = !1, Xa, rc = "undefined" != typeof TextDecoder ? new TextDecoder("utf8") : F, rd, W, O, Ba, T, m, D, K, ja, zc, dd = [], $c = [], Wh = [], Zh = [], bd = [], wa = 0, xb = null, Ha = null;
    var ma = "client.wasm";
    sc(ma) || (ma = Fh(ma));
    var I, Y, Jc = {
        4544592: () => "undefined" !== typeof window.PublicKeyCredential,
        4544657: (a, b, c, d, e, f, h, n, q, u, v, A, C) => {
            function r(G) {
                G = new Uint8Array(G);
                var ca = aa(G.length || 1);
                W.set(G, ca);
                return [ca, G.length]
            }
            function E() {
                Pb(a, 0, 0, 0, 0, 0, 0, 0, 0)
            }
            var L = F;
            try {
                var H = l.cp6AuthAbortController;
                H && H.abort();
                L = (l.cp6AuthAbortController = new AbortController).signal
            } catch (G) {}
            try {
                navigator.credentials.create({
                    signal: L,
                    publicKey: {
                        authenticatorSelection: {
                            userVerification: "discouraged",
                            residentKey: "required",
                            requireResidentKey: !0
                        },
                        attestation: "none",
                        challenge: O.slice(u, u + v),
                        pubKeyCredParams: [{
                            alg: -7,
                            type: "public-key"
                        }, {
                            alg: -257,
                            type: "public-key"
                        }],
                        rp: {
                            id: x(b, c),
                            name: x(d, e)
                        },
                        user: {
                            id: O.slice(f, f + h),
                            name: x(n, q),
                            displayName: x(A, C)
                        }
                    }
                }).then(function(G) {
                    var ca = 0
                      , B = null;
                    try {
                        var P = G.response
                          , V = P.getPublicKey();
                        ca = P.getPublicKeyAlgorithm();
                        V && (B = [r(G.rawId), r(V), r(P.clientDataJSON)])
                    } catch (fa) {
                        console.warn("[cp6::auth] Couldn't read the credential", fa),
                        B = null
                    }
                    if (!B)
                        return E();
                    Pb(a, 1, B[0][0], B[0][1], B[1][0], B[1][1], ca, B[2][0], B[2][1]);
                    for (G = 0; G < B.length; ++G)
                        pa(B[G][0])
                }, function(G) {
                    console.warn("[cp6::auth] Credential request was rejected", G);
                    E()
                })
            } catch (G) {
                console.warn("[cp6::auth] Credential request failed", G),
                E()
            }
        }
        ,
        4546357: (a, b, c, d, e) => {
            function f(u) {
                u = new Uint8Array(u || 0);
                var v = aa(u.length || 1);
                W.set(u, v);
                return [v, u.length]
            }
            function h() {
                Qb(a, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0)
            }
            var n = F;
            try {
                var q = l.cp6AuthAbortController;
                q && q.abort();
                n = (l.cp6AuthAbortController = new AbortController).signal
            } catch (u) {}
            try {
                navigator.credentials.get({
                    signal: n,
                    mediation: "optional",
                    publicKey: {
                        challenge: O.slice(d, d + e),
                        rpId: x(b, c),
                        userVerification: "discouraged"
                    }
                }).then(function(u) {
                    var v = null;
                    try {
                        var A = u.response;
                        v = [f(A.clientDataJSON), f(A.authenticatorData), f(A.signature), f(A.userHandle), f(u.rawId)]
                    } catch (C) {
                        console.warn("[cp6::auth] Couldn't read the credential", C),
                        v = null
                    }
                    if (!v)
                        return h();
                    Qb(a, 1, v[0][0], v[0][1], v[1][0], v[1][1], v[2][0], v[2][1], v[3][0], v[3][1], v[4][0], v[4][1]);
                    for (u = 0; u < v.length; ++u)
                        pa(v[u][0])
                }, function(u) {
                    console.warn("[cp6::auth] Credential request was rejected", u);
                    h()
                })
            } catch (u) {
                console.warn("[cp6::auth] Credential request failed", u),
                h()
            }
        }
        ,
        4547745: () => {
            try {
                navigator.credentials && navigator.credentials.preventSilentAccess && navigator.credentials.preventSilentAccess().catch(function() {})
            } catch (a) {}
        }
        ,
        4547921: (a, b, c, d, e, f, h, n) => {
            try {
                PublicKeyCredential.signalCurrentUserDetails && PublicKeyCredential.signalCurrentUserDetails({
                    rpId: x(a, b),
                    userId: x(c, d),
                    name: x(e, f),
                    displayName: x(h, n)
                }).catch(function() {})
            } catch (q) {}
        }
        ,
        4548206: (a, b, c, d) => {
            try {
                PublicKeyCredential.signalUnknownCredential && PublicKeyCredential.signalUnknownCredential({
                    rpId: x(a, b),
                    credentialId: x(c, d)
                }).catch(function() {})
            } catch (e) {}
        }
        ,
        4548428: a => xa(encodeURIComponent(x(a))),
        4548491: a => {
            var b = x(a);
            setTimeout(function() {
                window.onbeforeunload = null;
                var c = new URL(window.location);
                c.hash = "";
                c.searchParams.set("cp6_web_hash", b);
                window.location = c
            }, 500)
        }
        ,
        4548716: () => {
            setTimeout(vd, 500)
        }
        ,
        4548749: () => !!(window.googletag && "undefined" != typeof window.google_srt && window.aiptag && window.aiptag.cmd && window.aiptag.cmd.player && window.aiptag.cmd.player.push && window.aiptag.adplayer && window.aiptag.adplayer.startPreRoll),
        4549040: () => R((new URL(window.location)).searchParams.get("state")),
        4549122: () => R((new URL(window.location)).searchParams.get("code")),
        4549203: a => {
            a = new URL(x(a));
            var b = new URL(window.location)
              , c = !1;
            a.searchParams.forEach(function(d, e) {
                -1 == b.searchParams.getAll(e).indexOf(d) && (c = !0)
            });
            return c ? !1 : !0
        }
        ,
        4549471: () => {
            try {
                var a = new URL(window.location);
                a.searchParams.delete("state");
                a.searchParams.delete("code");
                a.searchParams.delete("oauth2");
                window.history.replaceState({}, document.title, a)
            } catch (b) {
                console.error(b)
            }
        }
        ,
        4549704: () => -1 != navigator.userAgent.indexOf("iPhone") || -1 != navigator.userAgent.indexOf("iPad") || -1 != navigator.userAgent.indexOf("Android") || -1 != navigator.userAgent.indexOf("Mobile") || -1 != navigator.userAgent.indexOf("Tablet"),
        4549946: () => -1 != navigator.userAgent.indexOf("iPad") || -1 != navigator.userAgent.indexOf("Tablet"),
        4550046: () => -1 != navigator.userAgent.indexOf("iPhone") || -1 != navigator.userAgent.indexOf("iPad") || -1 != navigator.userAgent.indexOf("Macintosh"),
        4550196: () => window.innerWidth < window.innerHeight,
        4550247: a => !!(x(a) in window),
        4550290: (a, b, c) => !!window[x(a)][x(b)][x(c)],
        4550365: (a, b, c) => !!window[x(a)][x(b)][x(c)],
        4550440: (a, b, c) => !!window[x(a)][x(b)][x(c)],
        4550515: (a, b, c) => !!window[x(a)][x(b)][x(c)],
        4550590: (a, b, c) => !!window[x(a)][x(b)](x(c)),
        4550665: (a, b, c) => 0 < window[x(a)][x(b)](x(c)).length,
        4550749: a => x(a) in window,
        4550790: a => x(a) in window,
        4550831: a => x(a) in window,
        4550872: (a, b, c) => {
            a = y[a];
            if (!a)
                return !1;
            b = a[x(b)];
            if (!b)
                return !1;
            a = b.__proto__;
            try {
                b.__proto__ = Object.create(b),
                b++
            } catch (d) {
                return -1 != (d + "").indexOf(x(c))
            } finally {
                try {
                    b.__proto__ = a
                } catch (d) {}
            }
            return !1
        }
        ,
        4551184: (a, b, c) => {
            a = window[x(a)][x(b)][x(c)];
            return !("function" == typeof a && Xh.apply(a).indexOf(!0))
        }
        ,
        4551276: (a, b, c) => {
            window[x(c)](x(a), function(d) {
                Rb(d[x(b)])
            })
        }
        ,
        4551372: (a, b, c) => {
            window[x(c)](x(a), function(d) {
                Rb(d[x(b)])
            })
        }
        ,
        4551468: a => {
            a = new RegExp(x(a));
            for (var b in window)
                if (a.test(b))
                    return !0;
            return !1
        }
        ,
        4551575: (a, b) => !!window[x(a)][x(b)],
        4551632: a => {
            try {
                window.location = x(a)
            } catch (b) {
                console.error(b)
            }
        }
        ,
        4551709: a => {
            try {
                window.open(x(a), "_blank").focus()
            } catch (b) {
                console.error(b)
            }
        }
        ,
        4551799: () => R(window.location.hash.slice(1)),
        4551858: () => {
            var a = document.getElementById("canvas")
              , b = document.createElement("canvas");
            b.id = "canvasOverlay";
            a.parentNode.insertBefore(b, a.nextSibling)
        }
        ,
        4552067: () => document.documentElement.clientWidth || window.innerWidth,
        4552137: () => document.documentElement.clientHeight || window.innerHeight,
        4552209: () => {
            var a = document.getElementById("canvas")
              , b = document.getElementById("canvasOverlay");
            b.width != a.width && (b.width = a.width);
            b.height != a.height && (b.height = a.height)
        }
        ,
        4552479: (a, b, c) => {
            m[b >> 2] = y[a].canvas.width;
            m[c >> 2] = y[a].canvas.height
        }
        ,
        4552582: a => {
            document.getElementById("canvas").dataset.fakeLandscape = a ? "true" : "false";
            document.getElementById("textInputContainer").dataset.fakeLandscape = a ? "true" : "false"
        }
        ,
        4552798: () => RegExp("Chrome/14[23].").test(window.navigator.userAgent),
        4552876: (a, b) => {
            wd(a, b)
        }
        ,
        4552906: () => "https:" == location.protocol,
        4552948: () => (new Date("August 1, 2000 00:00:00")).getTimezoneOffset(),
        4553018: a => {
            a = window.__worldLocal.socket(x(a));
            var b = new WebSocket(a);
            (new URL(a)).hostname != (new URL(b.url)).hostname && (document.getElementById("loading").style.display = "none",
            document.getElementById("unsupported").style.display = "none",
            document.getElementById("errorDialog").style.display = "block",
            document.getElementById("canvas").style.display = "none");
            b.binaryType = "arraybuffer";
            b.yh = [];
            b.onopen = function() {
                b.yh.push([2, 0, 0]);
                Sa()
            }
            ;
            b.onerror = function() {
                b.yh.push([3, 0, 0]);
                Sa()
            }
            ;
            b.onclose = function() {
                b.yh.push([4, 0, 0]);
                Sa()
            }
            ;
            b.onmessage = function(c) {
                c = new Uint8Array(c.data);
                var d = aa(c.length);
                W.set(c, d);
                b.yh.push([1, d, c.length]);
                Sa()
            }
            ;
            for (a = 0; a < na.length; ++a)
                if (null == na[a])
                    return na[a] = b,
                    a;
            na.push(b);
            return na.length - 1
        }
        ,
        4553771: a => {
            var b = na[a];
            b.onopen = b.onclose = b.onmessage = b.onerror = function() {}
            ;
            for (var c = 0; c < b.yh.length; ++c)
                pa(b.yh[c][1]);
            b.yh = null;
            try {
                b.close()
            } catch (d) {}
            na[a] = null
        }
        ,
        4553997: a => 1 == na[a].readyState,
        4554041: (a, b, c) => {
            a = na[a];
            if (1 != a.readyState)
                return 0;
            try {
                a.send(W.subarray(b, b + c))
            } catch (d) {
                return 0
            }
            return 1
        }
        ,
        4554178: (a, b, c) => {
            a = na[a];
            if (0 == a.yh.length)
                return 0;
            a = a.yh.shift();
            D[b >> 2] = a[1];
            m[c >> 2] = a[2];
            return a[0]
        }
        ,
        4554330: a => {
            a = setTimeout(function() {
                kb[b] = null;
                Mb.push(b);
                sd(b)
            }, a);
            if (0 < Mb.length) {
                var b = Mb.pop();
                kb[b] = a
            } else
                b = kb.length,
                kb.push(a);
            return b
        }
        ,
        4554609: () => {
            if (!document.referrer)
                return !1;
            var a = (new URL(document.referrer)).host;
            if ("florr.io" == a || -1 == a.indexOf("florr"))
                return !1;
            window.top.location = "https://florr.io/";
            return !0
        }
        ,
        4554835: () => {
            if (window == window.top || window.parent == window.top)
                return !1;
            window.top.location = "https://florr.io/";
            return !0
        }
        ,
        4554965: () => {
            try {
                window.screen.orientation.lock("landscape").catch(function() {})
            } catch (a) {}
        }
        ,
        4555052: () => {
            function a() {
                console.log("%cDO NOT PASTE ANYTHING IN HERE. IF YOU DIDN'T WRITE THE CODE, YOU DON'T KNOW WHAT IT DOES. IT MIGHT CAUSE YOUR ACCOUNT TO GET BANNED. YOU HAVE BEEN WARNED. DO NOT TRUST OTHERS.", "background: #f00; color: #fff; border-radius: 2px; padding: 2px;")
            }
            setInterval(a, 5E3);
            a()
        }
        ,
        4555361: () => {
            document.getElementById("canvas").style.cursor = "default"
        }
        ,
        4555425: () => {
            document.getElementById("canvas").style.cursor = "pointer"
        }
        ,
        4555489: () => {
            document.getElementById("canvas").style.cursor = "text"
        }
        ,
        4555550: a => {
            la[a].blur()
        }
        ,
        4555582: a => {
            la[a].focus()
        }
        ,
        4555615: a => {
            var b = document.createElement("input");
            b.type = "text";
            b.className = "textInput";
            b.value = x(a);
            b.style.position = "fixed";
            b.onfocus = function() {
                td(c)
            }
            ;
            document.getElementById("textInputContainer").appendChild(b);
            if (0 < Lb.length) {
                var c = Lb.pop();
                la[c] = b
            } else
                c = la.length,
                la.push(b);
            return c
        }
        ,
        4556047: (a, b, c, d, e, f, h, n, q, u, v, A, C) => {
            a = la[a];
            v = document.getElementById("canvas").width / (v ? window.innerHeight : window.innerWidth);
            a.maxLength = 0 > u ? null : u;
            a.disabled = !C;
            a.style.left = b / v + "px";
            a.style.top = c / v + "px";
            a.style.width = (d - 2 * q) / v + "px";
            a.style.height = e / v + "px";
            a.style.fontSize = (2048 * f | 0) / 2048 / v + "px";
            a.style.color = "rgb(" + (h >> 16) + ", " + (h >> 8 & 255) + ", " + (h & 255) + ")";
            a.style.paddingLeft = q / v + "px";
            a.style.paddingRight = q / v + "px";
            a.style.textAlign = A ? "center" : "start";
            n ? document.activeElement != a && a.focus() : document.activeElement == a && a.blur()
        }
        ,
        4556737: a => {
            document.getElementById("textInputContainer").removeChild(la[a]);
            la[a] = null;
            Lb.push(a)
        }
        ,
        4556880: (a, b) => {
            la[a].value = x(b)
        }
        ,
        4556941: (a, b, c) => {
            a = la[a];
            "backward" == a.selectionDirection ? (D[b >> 2] = a.selectionEnd,
            D[c >> 2] = a.selectionStart) : (D[b >> 2] = a.selectionStart,
            D[c >> 2] = a.selectionEnd)
        }
        ,
        4557167: (a, b, c) => {
            a = la[a];
            b > c ? (a.selectionStart = c,
            a.selectionEnd = b,
            a.selectionDirection = "backward") : b < c ? (a.selectionStart = b,
            a.selectionEnd = c,
            a.selectionDirection = "forward") : (a.selectionStart = a.selectionEnd = b,
            a.selectionDirection = "none")
        }
        ,
        4557484: (a, b) => {
            a = la[a];
            return a.value != x(b) ? R(a.value) : 0
        }
        ,
        4557595: a => {
            a = la[a];
            document.activeElement != a && a.focus()
        }
        ,
        4557674: () => R(window.__worldLocal?.hostname ?? location.hostname),
        4557721: () => "undefined" != typeof window.Android,
        4557773: () => -1 != window.navigator.userAgent.indexOf("Android") && /\bwv\b/.test(window.navigator.userAgent),
        4557882: () => /webview/i.test(window.navigator.userAgent),
        4557938: () => /\(Linux; Android [0-9.]+; [^\)]*Build/i.test(window.navigator.userAgent),
        4558024: () => "undefined" != typeof performance && performance.now,
        4558088: () => performance.now(),
        4558118: () => Date.now(),
        4558141: (a, b) => {
            window.localStorage[x(a)] = x(b)
        }
        ,
        4558203: a => {
            delete window.localStorage[x(a)]
        }
        ,
        4558253: a => R(window.localStorage[x(a)] || null),
        4558328: (a, b, c) => {
            a = qc("0aA-_", a);
            K[b >> 2] = -a.fontBoundingBoxAscent;
            K[c >> 2] = a.fontBoundingBoxDescent
        }
        ,
        4558458: (a, b, c) => qc(Ub(b, c), a).width,
        4558522: a => R(y[a].canvas.toDataURL()),
        4558587: () => !1,
        4558615: () => /^((?!chrome|android|firefox|edge).)*safari/i.test(window.navigator.userAgent),
        4558706: () => R(navigator.userAgent),
        4558755: () => R(document.referrer),
        4558802: () => R(navigator.language),
        4558850: () => "https:" == location.protocol,
        4558892: () => "zh" == window.navigator.language.slice(0, 2),
        4558949: () => {
            var a = location.hostname;
            if ("florr.io" == a || a.endsWith(".florr.io"))
                a = "florr.io";
            return R(a)
        }
        ,
        4559088: () => R(navigator.userAgent),
        4559137: () => R(navigator.language),
        4559185: () => R(navigator.vendor || ""),
        4559237: () => R((navigator.languages || []).join(",")),
        4559304: () => R(Array.prototype.slice.apply(window.navigator.mimeTypes).map(function(a) {
            return a.type + "," + a.suffixes
        }).join(";")),
        4559453: () => R(Array.prototype.slice.apply(navigator.plugins).map(function(a) {
            return a.name
        }).join(",")),
        4559574: () => Math.round(screen.width * window.devicePixelRatio),
        4559637: () => Math.round(screen.height * window.devicePixelRatio),
        4559701: () => Math.tanh(.6),
        4559728: () => Math.tanh(.7),
        4559755: () => Math.tanh(.8),
        4559782: () => {
            try {
                return window.localStorage,
                !1
            } catch (a) {
                return !0
            }
        }
        ,
        4559854: a => {
            document.documentElement.lang = x(a).replace(/_/g, "-")
        }
        ,
        4559927: () => R(window.navigator.languages.join(",")),
        4559993: a => {
            document.documentElement.lang = x(a).replace(/_/g, "-")
        }
        ,
        4560066: () => {
            window.florrio = window.florrio || {};
            window.florrio.utils = window.florrio.utils || {};
            window.florrio.utils.uploadCustomLang = function() {
                window.showOpenFilePicker({
                    id: "custom-lang-upload",
                    multiple: !0,
                    excludeAcceptAllOption: !0,
                    types: [{
                        description: "Translation files",
                        accept: {
                            "text/plain": [".txt"]
                        }
                    }]
                }).then(async function(a) {
                    a = (await Promise.all(a.map(async function(b) {
                        b = await b.getFile();
                        return "changelog.txt" == b.name ? (localStorage.setItem("florrio_custom_changelog", await b.text()),
                        "") : await b.text()
                    }))).join("\n");
                    localStorage.setItem("florrio_custom_lang", a);
                    window.location.reload(!0)
                }).catch(function(a) {
                    console.error(a)
                })
            }
        }
        ,
        4560859: () => "fontBoundingBoxDescent" in window.TextMetrics.prototype,
        4560928: () => "https:" == location.protocol,
        4560970: () => "undefined" !== typeof AudioContext || "undefined" !== typeof webkitAudioContext ? !0 : !1,
        4561117: () => "undefined" !== typeof navigator.mediaDevices && "undefined" !== typeof navigator.mediaDevices.getUserMedia || "undefined" !== typeof navigator.webkitGetUserMedia ? !0 : !1,
        4561351: a => {
            "undefined" === typeof l.SDL2 && (l.SDL2 = {});
            var b = l.SDL2;
            a ? b.capture = {} : b.audio = {};
            b.Tg || ("undefined" !== typeof AudioContext ? b.Tg = new AudioContext : "undefined" !== typeof webkitAudioContext && (b.Tg = new webkitAudioContext),
            b.Tg && Ih(b.Tg));
            return b.Tg === F ? -1 : 0
        }
        ,
        4561844: () => l.SDL2.Tg.sampleRate,
        4561912: (a, b, c, d) => {
            function e() {}
            function f(n) {
                h.capture.Fi !== F && (clearTimeout(h.capture.Fi),
                h.capture.Fi = F);
                h.capture.Zi = h.Tg.createMediaStreamSource(n);
                h.capture.eh = h.Tg.createScriptProcessor(b, a, 1);
                h.capture.eh.onaudioprocess = function(q) {
                    h !== F && h.capture !== F && (q.outputBuffer.getChannelData(0).fill(0),
                    h.capture.oj = q.inputBuffer,
                    yb("vi", c, [d]))
                }
                ;
                h.capture.Zi.connect(h.capture.eh);
                h.capture.eh.connect(h.Tg.destination);
                h.capture.stream = n
            }
            var h = l.SDL2;
            h.capture.dj = h.Tg.createBuffer(a, b, h.Tg.sampleRate);
            h.capture.dj.getChannelData(0).fill(0);
            h.capture.Fi = setTimeout(function() {
                h.capture.oj = h.capture.dj;
                yb("vi", c, [d])
            }, b / h.Tg.sampleRate * 1E3);
            navigator.mediaDevices !== F && navigator.mediaDevices.getUserMedia !== F ? navigator.mediaDevices.getUserMedia({
                audio: !0,
                video: !1
            }).then(f).catch(e) : navigator.webkitGetUserMedia !== F && navigator.webkitGetUserMedia({
                audio: !0,
                video: !1
            }, f, e)
        }
        ,
        4563564: (a, b, c, d) => {
            var e = l.SDL2;
            e.audio.eh = e.Tg.createScriptProcessor(b, 0, a);
            e.audio.eh.onaudioprocess = function(f) {
                e !== F && e.audio !== F && (e.audio.lk = f.outputBuffer,
                yb("vi", c, [d]))
            }
            ;
            e.audio.eh.connect(e.Tg.destination)
        }
        ,
        4563974: (a, b) => {
            for (var c = l.SDL2, d = c.capture.oj.numberOfChannels, e = 0; e < d; ++e) {
                var f = c.capture.oj.getChannelData(e);
                if (f.length != b)
                    throw "Web Audio capture buffer length mismatch! Destination size: " + f.length + " samples vs expected " + b + " samples!";
                if (1 == d)
                    for (var h = 0; h < b; ++h)
                        Bc(a + 4 * h, f[h], "float");
                else
                    for (h = 0; h < b; ++h)
                        Bc(a + 4 * (h * d + e), f[h], "float")
            }
        }
        ,
        4564579: (a, b) => {
            for (var c = l.SDL2, d = c.audio.lk.numberOfChannels, e = 0; e < d; ++e) {
                var f = c.audio.lk.getChannelData(e);
                if (f.length != b)
                    throw "Web Audio output buffer length mismatch! Destination size: " + f.length + " samples vs expected " + b + " samples!";
                for (var h = 0; h < b; ++h)
                    f[h] = K[a + (h * d + e << 2) >> 2]
            }
        }
        ,
        4565059: a => {
            var b = l.SDL2;
            if (a) {
                b.capture.Fi !== F && clearTimeout(b.capture.Fi);
                if (b.capture.stream !== F) {
                    a = b.capture.stream.getAudioTracks();
                    for (var c = 0; c < a.length; c++)
                        b.capture.stream.removeTrack(a[c]);
                    b.capture.stream = F
                }
                b.capture.eh !== F && (b.capture.eh.onaudioprocess = function() {}
                ,
                b.capture.eh.disconnect(),
                b.capture.eh = F);
                b.capture.Zi !== F && (b.capture.Zi.disconnect(),
                b.capture.Zi = F);
                b.capture.dj !== F && (b.capture.dj = F);
                b.capture = F
            } else
                b.audio.eh != F && (b.audio.eh.disconnect(),
                b.audio.eh = F),
                b.audio = F;
            b.Tg !== F && b.audio === F && b.capture === F && (b.Tg.close(),
            b.Tg = F)
        }
        ,
        4566231: (a, b, c) => {
            l.SDL2 || (l.SDL2 = {});
            var d = l.SDL2;
            d.rl !== l.canvas && (d.oh = l.createContext(l.canvas, !1, !0),
            d.rl = l.canvas);
            if (d.w !== a || d.Pl !== b || d.Sl !== d.oh)
                d.image = d.oh.createImageData(a, b),
                d.w = a,
                d.Pl = b,
                d.Sl = d.oh;
            a = d.image.data;
            b = c >> 2;
            var e = 0;
            if ("undefined" !== typeof CanvasPixelArray && a instanceof CanvasPixelArray)
                for (c = a.length; e < c; ) {
                    var f = m[b];
                    a[e] = f & 255;
                    a[e + 1] = f >> 8 & 255;
                    a[e + 2] = f >> 16 & 255;
                    a[e + 3] = 255;
                    b++;
                    e += 4
                }
            else if (d.vl !== a && (d.ul = new Int32Array(a.buffer),
            d.wl = new Uint8Array(a.buffer),
            d.vl = a),
            a = d.ul,
            c = a.length,
            a.set(m.subarray(b, b + c)),
            a = d.wl,
            b = 3,
            e = b + 4 * c,
            0 == c % 8)
                for (; b < e; )
                    a[b] = 255,
                    b = b + 4 | 0,
                    a[b] = 255,
                    b = b + 4 | 0,
                    a[b] = 255,
                    b = b + 4 | 0,
                    a[b] = 255,
                    b = b + 4 | 0,
                    a[b] = 255,
                    b = b + 4 | 0,
                    a[b] = 255,
                    b = b + 4 | 0,
                    a[b] = 255,
                    b = b + 4 | 0,
                    a[b] = 255,
                    b = b + 4 | 0;
            else
                for (; b < e; )
                    a[b] = 255,
                    b = b + 4 | 0;
            d.oh.putImageData(d.image, 0, 0)
        }
        ,
        4567700: (a, b, c, d, e) => {
            var f = document.createElement("canvas");
            f.width = a;
            f.height = b;
            var h = f.getContext("2d");
            a = h.createImageData(a, b);
            b = a.data;
            e >>= 2;
            var n = 0, q;
            if ("undefined" !== typeof CanvasPixelArray && b instanceof CanvasPixelArray)
                for (q = b.length; n < q; ) {
                    var u = m[e];
                    b[n] = u & 255;
                    b[n + 1] = u >> 8 & 255;
                    b[n + 2] = u >> 16 & 255;
                    b[n + 3] = u >> 24 & 255;
                    e++;
                    n += 4
                }
            else
                b = new Int32Array(b.buffer),
                q = b.length,
                b.set(m.subarray(e, e + q));
            h.putImageData(a, 0, 0);
            c = 0 === c && 0 === d ? "url(" + f.toDataURL() + "), auto" : "url(" + f.toDataURL() + ") " + c + " " + d + ", auto";
            d = aa(c.length + 1);
            Q(c, d, c.length + 1);
            return d
        }
        ,
        4568689: a => {
            l.canvas && (l.canvas.style.cursor = x(a))
        }
        ,
        4568772: () => {
            l.canvas && (l.canvas.style.cursor = "none")
        }
        ,
        4568841: () => window.innerWidth,
        4568871: () => window.innerHeight,
        4568902: (a, b) => {
            alert(x(a) + "\n\n" + x(b))
        }
        ,
        4568959: () => {
            var a = document.getElementById("xsolla-container");
            if (a) {
                var b = document.getElementById("xsolla-container2");
                b && (delete window.xsolla_window,
                delete a.dataset.active,
                b.removeChild(document.getElementById("xsolla-iframe")))
            }
        }
        ,
        4569265: () => {
            var a = document.getElementById("xsolla-container");
            return a ? !!a.dataset.active : !1
        }
        ,
        4569394: () => R(window.navigator.language || ""),
        4569455: () => R((window.navigator.languages || []).join(",")),
        4569527: () => (new Date).getTimezoneOffset(),
        4569570: () => R(window.navigator.platform || ""),
        4569631: () => R((window.navigator.userAgent || "").replace(/[0-9.]/gm, "")),
        4569719: () => R(window.navigator.vendor || ""),
        4569778: () => window.navigator.hardwareConcurrency,
        4569827: a => {
            var b = document.getElementById("xsolla-container");
            if (b) {
                var c = document.getElementById("xsolla-container2");
                if (c) {
                    var d = document.createElement("iframe");
                    d.setAttribute("id", "xsolla-iframe");
                    d.setAttribute("src", x(a));
                    window.xsolla_window = d.contentWindow;
                    window.xsolla_listener_setup || (window.xsolla_listener_setup = !0,
                    window.addEventListener("message", function(e) {
                        e.source == window.xsolla_window && console.log("Received xsolla message:", e)
                    }),
                    (a = document.getElementById("xsolla-close")) && a.addEventListener("click", ud));
                    b.dataset.active = "true";
                    c.appendChild(d)
                }
            }
        }
    }, Za = [], N = {
        Gj: a => "/" === a.charAt(0),
        ym: a => /^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/.exec(a).slice(1),
        Mj: (a, b) => {
            for (var c = 0, d = a.length - 1; 0 <= d; d--) {
                var e = a[d];
                "." === e ? a.splice(d, 1) : ".." === e ? (a.splice(d, 1),
                c++) : c && (a.splice(d, 1),
                c--)
            }
            if (b)
                for (; c; c--)
                    a.unshift("..");
            return a
        }
        ,
        normalize: a => {
            var b = N.Gj(a)
              , c = "/" === a.substr(-1);
            (a = N.Mj(a.split("/").filter(d => !!d), !b).join("/")) || b || (a = ".");
            a && c && (a += "/");
            return (b ? "/" : "") + a
        }
        ,
        dirname: a => {
            var b = N.ym(a);
            a = b[0];
            b = b[1];
            if (!a && !b)
                return ".";
            b && (b = b.substr(0, b.length - 1));
            return a + b
        }
        ,
        Dh: a => {
            if ("/" === a)
                return "/";
            a = N.normalize(a);
            a = a.replace(/\/$/, "");
            var b = a.lastIndexOf("/");
            return -1 === b ? a : a.substr(b + 1)
        }
        ,
        join: function() {
            return N.normalize(Array.prototype.slice.call(arguments, 0).join("/"))
        },
        Mh: (a, b) => N.normalize(a + "/" + b)
    }, qa = {
        resolve: function() {
            for (var a = "", b = !1, c = arguments.length - 1; -1 <= c && !b; c--) {
                b = 0 <= c ? arguments[c] : g.Pi();
                if ("string" != typeof b)
                    throw new TypeError("Arguments to path.resolve must be strings");
                if (!b)
                    return "";
                a = b + "/" + a;
                b = N.Gj(b)
            }
            a = N.Mj(a.split("/").filter(d => !!d), !b).join("/");
            return (b ? "/" : "") + a || "."
        },
        Rk: (a, b) => {
            function c(h) {
                for (var n = 0; n < h.length && "" === h[n]; n++)
                    ;
                for (var q = h.length - 1; 0 <= q && "" === h[q]; q--)
                    ;
                return n > q ? [] : h.slice(n, q - n + 1)
            }
            a = qa.resolve(a).substr(1);
            b = qa.resolve(b).substr(1);
            a = c(a.split("/"));
            b = c(b.split("/"));
            for (var d = Math.min(a.length, b.length), e = d, f = 0; f < d; f++)
                if (a[f] !== b[f]) {
                    e = f;
                    break
                }
            d = [];
            for (f = e; f < a.length; f++)
                d.push("..");
            d = d.concat(b.slice(e));
            return d.join("/")
        }
    }, sa = {
        Yk: [],
        zh: function() {},
        Dn: function() {},
        register: function(a, b) {
            sa.Yk[a] = {
                input: [],
                ah: [],
                ei: b
            };
            g.Rj(a, sa.Ng)
        },
        Ng: {
            open: function(a) {
                var b = sa.Yk[a.node.Bi];
                if (!b)
                    throw new g.Hg(43);
                a.Sg = b;
                a.seekable = !1
            },
            close: function(a) {
                a.Sg.ei.flush(a.Sg)
            },
            flush: function(a) {
                a.Sg.ei.flush(a.Sg)
            },
            read: function(a, b, c, d) {
                if (!a.Sg || !a.Sg.ei.Ak)
                    throw new g.Hg(60);
                for (var e = 0, f = 0; f < d; f++) {
                    try {
                        var h = a.Sg.ei.Ak(a.Sg)
                    } catch (n) {
                        throw new g.Hg(29);
                    }
                    if (h === F && 0 === e)
                        throw new g.Hg(6);
                    if (null === h || h === F)
                        break;
                    e++;
                    b[c + f] = h
                }
                e && (a.node.timestamp = Date.now());
                return e
            },
            write: function(a, b, c, d) {
                if (!a.Sg || !a.Sg.ei.Oj)
                    throw new g.Hg(60);
                try {
                    for (var e = 0; e < d; e++)
                        a.Sg.ei.Oj(a.Sg, b[c + e])
                } catch (f) {
                    throw new g.Hg(29);
                }
                d && (a.node.timestamp = Date.now());
                return e
            }
        },
        yl: {
            Ak: function(a) {
                if (!a.input.length) {
                    var b = null;
                    "undefined" != typeof window && "function" == typeof window.prompt ? (b = window.prompt("Input: "),
                    null !== b && (b += "\n")) : "function" == typeof readline && (b = readline(),
                    null !== b && (b += "\n"));
                    if (!b)
                        return null;
                    a.input = Ab(b, !0)
                }
                return a.input.shift()
            },
            Oj: function(a, b) {
                null === b || 10 === b ? (Ka(ya(a.ah, 0)),
                a.ah = []) : 0 != b && a.ah.push(b)
            },
            flush: function(a) {
                a.ah && 0 < a.ah.length && (Ka(ya(a.ah, 0)),
                a.ah = [])
            }
        },
        xl: {
            Oj: function(a, b) {
                null === b || 10 === b ? (ha(ya(a.ah, 0)),
                a.ah = []) : 0 != b && a.ah.push(b)
            },
            flush: function(a) {
                a.ah && 0 < a.ah.length && (ha(ya(a.ah, 0)),
                a.ah = [])
            }
        }
    }, J = {
        vh: null,
        Rg: function() {
            return J.createNode(null, "/", 16895, 0)
        },
        createNode: function(a, b, c, d) {
            if (g.Wl(c) || g.Xl(c))
                throw new g.Hg(63);
            J.vh || (J.vh = {
                dir: {
                    node: {
                        sh: J.Kg.sh,
                        Zg: J.Kg.Zg,
                        Nh: J.Kg.Nh,
                        Bh: J.Kg.Bh,
                        Di: J.Kg.Di,
                        ii: J.Kg.ii,
                        Ei: J.Kg.Ei,
                        Ci: J.Kg.Ci,
                        Ih: J.Kg.Ih
                    },
                    stream: {
                        th: J.Ng.th
                    }
                },
                file: {
                    node: {
                        sh: J.Kg.sh,
                        Zg: J.Kg.Zg
                    },
                    stream: {
                        th: J.Ng.th,
                        read: J.Ng.read,
                        write: J.Ng.write,
                        mi: J.Ng.mi,
                        $h: J.Ng.$h,
                        ci: J.Ng.ci
                    }
                },
                link: {
                    node: {
                        sh: J.Kg.sh,
                        Zg: J.Kg.Zg,
                        Rh: J.Kg.Rh
                    },
                    stream: {}
                },
                hk: {
                    node: {
                        sh: J.Kg.sh,
                        Zg: J.Kg.Zg
                    },
                    stream: g.kl
                }
            });
            c = g.createNode(a, b, c, d);
            g.Yg(c.mode) ? (c.Kg = J.vh.dir.node,
            c.Ng = J.vh.dir.stream,
            c.Mg = {}) : g.isFile(c.mode) ? (c.Kg = J.vh.file.node,
            c.Ng = J.vh.file.stream,
            c.Qg = 0,
            c.Mg = null) : g.vi(c.mode) ? (c.Kg = J.vh.link.node,
            c.Ng = J.vh.link.stream) : g.Ri(c.mode) && (c.Kg = J.vh.hk.node,
            c.Ng = J.vh.hk.stream);
            c.timestamp = Date.now();
            a && (a.Mg[b] = c,
            a.timestamp = c.timestamp);
            return c
        },
        an: function(a) {
            return a.Mg ? a.Mg.subarray ? a.Mg.subarray(0, a.Qg) : new Uint8Array(a.Mg) : new Uint8Array(0)
        },
        sk: function(a, b) {
            var c = a.Mg ? a.Mg.length : 0;
            c >= b || (b = Math.max(b, c * (1048576 > c ? 2 : 1.125) >>> 0),
            0 != c && (b = Math.max(b, 256)),
            c = a.Mg,
            a.Mg = new Uint8Array(b),
            0 < a.Qg && a.Mg.set(c.subarray(0, a.Qg), 0))
        },
        qm: function(a, b) {
            if (a.Qg != b)
                if (0 == b)
                    a.Mg = null,
                    a.Qg = 0;
                else {
                    var c = a.Mg;
                    a.Mg = new Uint8Array(b);
                    c && a.Mg.set(c.subarray(0, Math.min(b, a.Qg)));
                    a.Qg = b
                }
        },
        Kg: {
            sh: function(a) {
                var b = {};
                b.Bl = g.Ri(a.mode) ? a.id : 1;
                b.Ej = a.id;
                b.mode = a.mode;
                b.fm = 1;
                b.uid = 0;
                b.Ol = 0;
                b.Bi = a.Bi;
                g.Yg(a.mode) ? b.size = 4096 : g.isFile(a.mode) ? b.size = a.Qg : b.size = g.vi(a.mode) ? a.link.length : 0;
                b.ek = new Date(a.timestamp);
                b.Kk = new Date(a.timestamp);
                b.kk = new Date(a.timestamp);
                b.fl = 4096;
                b.gl = Math.ceil(b.size / b.fl);
                return b
            },
            Zg: function(a, b) {
                b.mode !== F && (a.mode = b.mode);
                b.timestamp !== F && (a.timestamp = b.timestamp);
                b.size !== F && J.qm(a, b.size)
            },
            Nh: function() {
                throw g.wj[44];
            },
            Bh: function(a, b, c, d) {
                return J.createNode(a, b, c, d)
            },
            Di: function(a, b, c) {
                if (g.Yg(a.mode)) {
                    try {
                        var d = g.Ah(b, c)
                    } catch (f) {}
                    if (d)
                        for (var e in d.Mg)
                            throw new g.Hg(55);
                }
                delete a.parent.Mg[a.name];
                a.parent.timestamp = Date.now();
                a.name = c;
                b.Mg[c] = a;
                b.timestamp = a.parent.timestamp;
                a.parent = b
            },
            ii: function(a, b) {
                delete a.Mg[b];
                a.timestamp = Date.now()
            },
            Ei: function(a, b) {
                var c = g.Ah(a, b), d;
                for (d in c.Mg)
                    throw new g.Hg(55);
                delete a.Mg[b];
                a.timestamp = Date.now()
            },
            Ci: function(a) {
                var b = [".", ".."], c;
                for (c in a.Mg)
                    a.Mg.hasOwnProperty(c) && b.push(c);
                return b
            },
            Ih: function(a, b, c) {
                a = J.createNode(a, b, 41471, 0);
                a.link = c;
                return a
            },
            Rh: function(a) {
                if (!g.vi(a.mode))
                    throw new g.Hg(28);
                return a.link
            }
        },
        Ng: {
            read: function(a, b, c, d, e) {
                var f = a.node.Mg;
                if (e >= a.node.Qg)
                    return 0;
                a = Math.min(a.node.Qg - e, d);
                if (8 < a && f.subarray)
                    b.set(f.subarray(e, e + a), c);
                else
                    for (d = 0; d < a; d++)
                        b[c + d] = f[e + d];
                return a
            },
            write: function(a, b, c, d, e, f) {
                if (!d)
                    return 0;
                a = a.node;
                a.timestamp = Date.now();
                if (b.subarray && (!a.Mg || a.Mg.subarray)) {
                    if (f)
                        return a.Mg = b.subarray(c, c + d),
                        a.Qg = d;
                    if (0 === a.Qg && 0 === e)
                        return a.Mg = b.slice(c, c + d),
                        a.Qg = d;
                    if (e + d <= a.Qg)
                        return a.Mg.set(b.subarray(c, c + d), e),
                        d
                }
                J.sk(a, e + d);
                if (a.Mg.subarray && b.subarray)
                    a.Mg.set(b.subarray(c, c + d), e);
                else
                    for (f = 0; f < d; f++)
                        a.Mg[e + f] = b[c + f];
                a.Qg = Math.max(a.Qg, e + d);
                return d
            },
            th: function(a, b, c) {
                1 === c ? b += a.position : 2 === c && g.isFile(a.node.mode) && (b += a.node.Qg);
                if (0 > b)
                    throw new g.Hg(28);
                return b
            },
            mi: function(a, b, c) {
                J.sk(a.node, b + c);
                a.node.Qg = Math.max(a.node.Qg, b + c)
            },
            $h: function(a, b, c, d, e) {
                if (!g.isFile(a.node.mode))
                    throw new g.Hg(43);
                a = a.node.Mg;
                if (e & 2 || a.buffer !== rd) {
                    if (0 < c || c + b < a.length)
                        a = a.subarray ? a.subarray(c, c + b) : Array.prototype.slice.call(a, c, c + b);
                    c = !0;
                    ia();
                    b = void 0;
                    if (!b)
                        throw new g.Hg(48);
                    W.set(a, b)
                } else
                    c = !1,
                    b = a.byteOffset;
                return {
                    wn: b,
                    Km: c
                }
            },
            ci: function(a, b, c, d, e) {
                if (!g.isFile(a.node.mode))
                    throw new g.Hg(43);
                if (e & 2)
                    return 0;
                J.Ng.write(a, b, 0, d, c, !1);
                return 0
            }
        }
    }, g = {
        root: null,
        yi: [],
        pk: {},
        streams: [],
        dm: 1,
        uh: null,
        mk: "/",
        Dj: !1,
        Dk: !0,
        Hg: null,
        wj: {},
        Gl: null,
        ej: 0,
        Pg: (a, b={}) => {
            a = qa.resolve(g.Pi(), a);
            if (!a)
                return {
                    path: "",
                    node: null
                };
            b = Object.assign({
                uj: !0,
                Qj: 0
            }, b);
            if (8 < b.Qj)
                throw new g.Hg(32);
            a = N.Mj(a.split("/").filter(h => !!h), !1);
            for (var c = g.root, d = "/", e = 0; e < a.length; e++) {
                var f = e === a.length - 1;
                if (f && b.parent)
                    break;
                c = g.Ah(c, a[e]);
                d = N.Mh(d, a[e]);
                g.Lh(c) && (!f || f && b.uj) && (c = c.xi.root);
                if (!f || b.rh)
                    for (f = 0; g.vi(c.mode); )
                        if (c = g.Rh(d),
                        d = qa.resolve(N.dirname(d), c),
                        c = g.Pg(d, {
                            Qj: b.Qj + 1
                        }).node,
                        40 < f++)
                            throw new g.Hg(32);
            }
            return {
                path: d,
                node: c
            }
        }
        ,
        Fh: a => {
            for (var b; ; ) {
                if (g.Si(a))
                    return a = a.Rg.Jk,
                    b ? "/" !== a[a.length - 1] ? a + "/" + b : a + b : a;
                b = b ? a.name + "/" + b : a.name;
                a = a.parent
            }
        }
        ,
        Bj: (a, b) => {
            for (var c = 0, d = 0; d < b.length; d++)
                c = (c << 5) - c + b.charCodeAt(d) | 0;
            return (a + c >>> 0) % g.uh.length
        }
        ,
        Bk: a => {
            var b = g.Bj(a.parent.id, a.name);
            a.Ph = g.uh[b];
            g.uh[b] = a
        }
        ,
        Ck: a => {
            var b = g.Bj(a.parent.id, a.name);
            if (g.uh[b] === a)
                g.uh[b] = a.Ph;
            else
                for (b = g.uh[b]; b; ) {
                    if (b.Ph === a) {
                        b.Ph = a.Ph;
                        break
                    }
                    b = b.Ph
                }
        }
        ,
        Ah: (a, b) => {
            var c = g.Zl(a);
            if (c)
                throw new g.Hg(c,a);
            for (c = g.uh[g.Bj(a.id, b)]; c; c = c.Ph) {
                var d = c.name;
                if (c.parent.id === a.id && d === b)
                    return c
            }
            return g.Nh(a, b)
        }
        ,
        createNode: (a, b, c, d) => {
            a = new g.dl(a,b,c,d);
            g.Bk(a);
            return a
        }
        ,
        sj: a => {
            g.Ck(a)
        }
        ,
        Si: a => a === a.parent,
        Lh: a => !!a.xi,
        isFile: a => 32768 === (a & 61440),
        Yg: a => 16384 === (a & 61440),
        vi: a => 40960 === (a & 61440),
        Ri: a => 8192 === (a & 61440),
        Wl: a => 24576 === (a & 61440),
        Xl: a => 4096 === (a & 61440),
        dn: a => 49152 === (a & 49152),
        Il: {
            r: 0,
            "r+": 2,
            w: 577,
            "w+": 578,
            a: 1089,
            "a+": 1090
        },
        bm: a => {
            var b = g.Il[a];
            if ("undefined" == typeof b)
                throw Error("Unknown file open mode: " + a);
            return b
        }
        ,
        tk: a => {
            var b = ["r", "w", "rw"][a & 3];
            a & 512 && (b += "w");
            return b
        }
        ,
        Qh: (a, b) => {
            if (g.Dk)
                return 0;
            if (!b.includes("r") || a.mode & 292) {
                if (b.includes("w") && !(a.mode & 146) || b.includes("x") && !(a.mode & 73))
                    return 2
            } else
                return 2;
            return 0
        }
        ,
        Zl: a => {
            var b = g.Qh(a, "x");
            return b ? b : a.Kg.Nh ? 0 : 2
        }
        ,
        Kj: (a, b) => {
            try {
                return g.Ah(a, b),
                20
            } catch (c) {}
            return g.Qh(a, "wx")
        }
        ,
        Yi: (a, b, c) => {
            try {
                var d = g.Ah(a, b)
            } catch (e) {
                return e.qh
            }
            if (a = g.Qh(a, "wx"))
                return a;
            if (c) {
                if (!g.Yg(d.mode))
                    return 54;
                if (g.Si(d) || g.Fh(d) === g.Pi())
                    return 10
            } else if (g.Yg(d.mode))
                return 31;
            return 0
        }
        ,
        $l: (a, b) => a ? g.vi(a.mode) ? 32 : g.Yg(a.mode) && ("r" !== g.tk(b) || b & 512) ? 31 : g.Qh(a, g.tk(b)) : 44,
        el: 4096,
        em: (a=0, b=g.el) => {
            for (; a <= b; a++)
                if (!g.streams[a])
                    return a;
            throw new g.Hg(33);
        }
        ,
        Yh: a => g.streams[a],
        jk: (a, b, c) => {
            g.Ji || (g.Ji = function() {
                this.cj = {}
            }
            ,
            g.Ji.prototype = {},
            Object.defineProperties(g.Ji.prototype, {
                object: {
                    get: function() {
                        return this.node
                    },
                    set: function(d) {
                        this.node = d
                    }
                },
                flags: {
                    get: function() {
                        return this.cj.flags
                    },
                    set: function(d) {
                        this.cj.flags = d
                    }
                },
                position: {
                    get: function() {
                        return this.cj.position
                    },
                    set: function(d) {
                        this.cj.position = d
                    }
                }
            }));
            a = Object.assign(new g.Ji, a);
            b = g.em(b, c);
            a.ri = b;
            return g.streams[b] = a
        }
        ,
        ll: a => {
            g.streams[a] = null
        }
        ,
        kl: {
            open: a => {
                a.Ng = g.Jl(a.node.Bi).Ng;
                a.Ng.open && a.Ng.open(a)
            }
            ,
            th: () => {
                throw new g.Hg(70);
            }
        },
        Ij: a => a >> 8,
        ln: a => a & 255,
        Oh: (a, b) => a << 8 | b,
        Rj: (a, b) => {
            g.pk[a] = {
                Ng: b
            }
        }
        ,
        Jl: a => g.pk[a],
        zk: a => {
            var b = [];
            for (a = [a]; a.length; ) {
                var c = a.pop();
                b.push(c);
                a.push.apply(a, c.yi)
            }
            return b
        }
        ,
        Wk: (a, b) => {
            function c(h) {
                g.ej--;
                return b(h)
            }
            function d(h) {
                if (h) {
                    if (!d.Cl)
                        return d.Cl = !0,
                        c(h)
                } else
                    ++f >= e.length && c(null)
            }
            "function" == typeof a && (b = a,
            a = !1);
            g.ej++;
            1 < g.ej && ha("warning: " + g.ej + " FS.syncfs operations in flight at once, probably just doing extra work");
            var e = g.zk(g.root.Rg)
              , f = 0;
            e.forEach(h => {
                if (!h.type.Wk)
                    return d(null);
                h.type.Wk(h, a, d)
            }
            )
        }
        ,
        Rg: (a, b, c) => {
            var d = "/" === c
              , e = !c;
            if (d && g.root)
                throw new g.Hg(10);
            if (!d && !e) {
                var f = g.Pg(c, {
                    uj: !1
                });
                c = f.path;
                f = f.node;
                if (g.Lh(f))
                    throw new g.Hg(10);
                if (!g.Yg(f.mode))
                    throw new g.Hg(54);
            }
            b = {
                type: a,
                un: b,
                Jk: c,
                yi: []
            };
            a = a.Rg(b);
            a.Rg = b;
            b.root = a;
            d ? g.root = a : f && (f.xi = b,
            f.Rg && f.Rg.yi.push(b));
            return a
        }
        ,
        Gn: a => {
            a = g.Pg(a, {
                uj: !1
            });
            if (!g.Lh(a.node))
                throw new g.Hg(28);
            a = a.node;
            var b = a.xi
              , c = g.zk(b);
            Object.keys(g.uh).forEach(d => {
                for (d = g.uh[d]; d; ) {
                    var e = d.Ph;
                    c.includes(d.Rg) && g.sj(d);
                    d = e
                }
            }
            );
            a.xi = null;
            a.Rg.yi.splice(a.Rg.yi.indexOf(b), 1)
        }
        ,
        Nh: (a, b) => a.Kg.Nh(a, b),
        Bh: (a, b, c) => {
            var d = g.Pg(a, {
                parent: !0
            }).node;
            a = N.Dh(a);
            if (!a || "." === a || ".." === a)
                throw new g.Hg(28);
            var e = g.Kj(d, a);
            if (e)
                throw new g.Hg(e);
            if (!d.Kg.Bh)
                throw new g.Hg(63);
            return d.Kg.Bh(d, a, b, c)
        }
        ,
        create: (a, b) => {
            b = b !== F ? b : 438;
            return g.Bh(a, b & 4095 | 32768, 0)
        }
        ,
        kh: (a, b) => {
            b = b !== F ? b : 511;
            return g.Bh(a, b & 1023 | 16384, 0)
        }
        ,
        mn: (a, b) => {
            a = a.split("/");
            for (var c = "", d = 0; d < a.length; ++d)
                if (a[d]) {
                    c += "/" + a[d];
                    try {
                        g.kh(c, b)
                    } catch (e) {
                        if (20 != e.qh)
                            throw e;
                    }
                }
        }
        ,
        $i: (a, b, c) => {
            "undefined" == typeof c && (c = b,
            b = 438);
            return g.Bh(a, b | 8192, c)
        }
        ,
        Ih: (a, b) => {
            if (!qa.resolve(a))
                throw new g.Hg(44);
            var c = g.Pg(b, {
                parent: !0
            }).node;
            if (!c)
                throw new g.Hg(44);
            b = N.Dh(b);
            var d = g.Kj(c, b);
            if (d)
                throw new g.Hg(d);
            if (!c.Kg.Ih)
                throw new g.Hg(63);
            return c.Kg.Ih(c, b, a)
        }
        ,
        Di: (a, b) => {
            var c = N.dirname(a)
              , d = N.dirname(b)
              , e = N.Dh(a)
              , f = N.Dh(b);
            var h = g.Pg(a, {
                parent: !0
            });
            var n = h.node;
            h = g.Pg(b, {
                parent: !0
            });
            h = h.node;
            if (!n || !h)
                throw new g.Hg(44);
            if (n.Rg !== h.Rg)
                throw new g.Hg(75);
            var q = g.Ah(n, e);
            a = qa.Rk(a, d);
            if ("." !== a.charAt(0))
                throw new g.Hg(28);
            a = qa.Rk(b, c);
            if ("." !== a.charAt(0))
                throw new g.Hg(55);
            try {
                var u = g.Ah(h, f)
            } catch (v) {}
            if (q !== u) {
                b = g.Yg(q.mode);
                if (e = g.Yi(n, e, b))
                    throw new g.Hg(e);
                if (e = u ? g.Yi(h, f, b) : g.Kj(h, f))
                    throw new g.Hg(e);
                if (!n.Kg.Di)
                    throw new g.Hg(63);
                if (g.Lh(q) || u && g.Lh(u))
                    throw new g.Hg(10);
                if (h !== n && (e = g.Qh(n, "w")))
                    throw new g.Hg(e);
                g.Ck(q);
                try {
                    n.Kg.Di(q, h, f)
                } catch (v) {
                    throw v;
                } finally {
                    g.Bk(q)
                }
            }
        }
        ,
        Ei: a => {
            var b = g.Pg(a, {
                parent: !0
            }).node;
            a = N.Dh(a);
            var c = g.Ah(b, a)
              , d = g.Yi(b, a, !0);
            if (d)
                throw new g.Hg(d);
            if (!b.Kg.Ei)
                throw new g.Hg(63);
            if (g.Lh(c))
                throw new g.Hg(10);
            b.Kg.Ei(b, a);
            g.sj(c)
        }
        ,
        Ci: a => {
            a = g.Pg(a, {
                rh: !0
            }).node;
            if (!a.Kg.Ci)
                throw new g.Hg(54);
            return a.Kg.Ci(a)
        }
        ,
        ii: a => {
            var b = g.Pg(a, {
                parent: !0
            }).node;
            if (!b)
                throw new g.Hg(44);
            a = N.Dh(a);
            var c = g.Ah(b, a)
              , d = g.Yi(b, a, !1);
            if (d)
                throw new g.Hg(d);
            if (!b.Kg.ii)
                throw new g.Hg(63);
            if (g.Lh(c))
                throw new g.Hg(10);
            b.Kg.ii(b, a);
            g.sj(c)
        }
        ,
        Rh: a => {
            a = g.Pg(a).node;
            if (!a)
                throw new g.Hg(44);
            if (!a.Kg.Rh)
                throw new g.Hg(28);
            return qa.resolve(g.Fh(a.parent), a.Kg.Rh(a))
        }
        ,
        stat: (a, b) => {
            a = g.Pg(a, {
                rh: !b
            }).node;
            if (!a)
                throw new g.Hg(44);
            if (!a.Kg.sh)
                throw new g.Hg(63);
            return a.Kg.sh(a)
        }
        ,
        jn: a => g.stat(a, !0),
        Mi: (a, b, c) => {
            a = "string" == typeof a ? g.Pg(a, {
                rh: !c
            }).node : a;
            if (!a.Kg.Zg)
                throw new g.Hg(63);
            a.Kg.Zg(a, {
                mode: b & 4095 | a.mode & -4096,
                timestamp: Date.now()
            })
        }
        ,
        en: (a, b) => {
            g.Mi(a, b, !0)
        }
        ,
        Xm: (a, b) => {
            a = g.Yh(a);
            if (!a)
                throw new g.Hg(8);
            g.Mi(a.node, b)
        }
        ,
        gk: (a, b, c, d) => {
            a = "string" == typeof a ? g.Pg(a, {
                rh: !d
            }).node : a;
            if (!a.Kg.Zg)
                throw new g.Hg(63);
            a.Kg.Zg(a, {
                timestamp: Date.now()
            })
        }
        ,
        fn: (a, b, c) => {
            g.gk(a, b, c, !0)
        }
        ,
        Ym: (a, b, c) => {
            a = g.Yh(a);
            if (!a)
                throw new g.Hg(8);
            g.gk(a.node, b, c)
        }
        ,
        truncate: (a, b) => {
            if (0 > b)
                throw new g.Hg(28);
            a = "string" == typeof a ? g.Pg(a, {
                rh: !0
            }).node : a;
            if (!a.Kg.Zg)
                throw new g.Hg(63);
            if (g.Yg(a.mode))
                throw new g.Hg(31);
            if (!g.isFile(a.mode))
                throw new g.Hg(28);
            var c = g.Qh(a, "w");
            if (c)
                throw new g.Hg(c);
            a.Kg.Zg(a, {
                size: b,
                timestamp: Date.now()
            })
        }
        ,
        $m: (a, b) => {
            a = g.Yh(a);
            if (!a)
                throw new g.Hg(8);
            if (0 === (a.flags & 2097155))
                throw new g.Hg(28);
            g.truncate(a.node, b)
        }
        ,
        In: (a, b, c) => {
            a = g.Pg(a, {
                rh: !0
            }).node;
            a.Kg.Zg(a, {
                timestamp: Math.max(b, c)
            })
        }
        ,
        open: (a, b, c) => {
            if ("" === a)
                throw new g.Hg(44);
            b = "string" == typeof b ? g.bm(b) : b;
            c = b & 64 ? ("undefined" == typeof c ? 438 : c) & 4095 | 32768 : 0;
            if ("object" == typeof a)
                var d = a;
            else {
                a = N.normalize(a);
                try {
                    d = g.Pg(a, {
                        rh: !(b & 131072)
                    }).node
                } catch (f) {}
            }
            var e = !1;
            if (b & 64)
                if (d) {
                    if (b & 128)
                        throw new g.Hg(20);
                } else
                    d = g.Bh(a, c, 0),
                    e = !0;
            if (!d)
                throw new g.Hg(44);
            g.Ri(d.mode) && (b &= -513);
            if (b & 65536 && !g.Yg(d.mode))
                throw new g.Hg(54);
            if (!e && (c = g.$l(d, b)))
                throw new g.Hg(c);
            b & 512 && !e && g.truncate(d, 0);
            b &= -131713;
            d = g.jk({
                node: d,
                path: g.Fh(d),
                flags: b,
                seekable: !0,
                position: 0,
                Ng: d.Ng,
                Em: [],
                error: !1
            });
            d.Ng.open && d.Ng.open(d);
            !l.logReadFiles || b & 1 || (g.Pj || (g.Pj = {}),
            a in g.Pj || (g.Pj[a] = 1));
            return d
        }
        ,
        close: a => {
            if (g.ti(a))
                throw new g.Hg(8);
            a.Aj && (a.Aj = null);
            try {
                a.Ng.close && a.Ng.close(a)
            } catch (b) {
                throw b;
            } finally {
                g.ll(a.ri)
            }
            a.ri = null
        }
        ,
        ti: a => null === a.ri,
        th: (a, b, c) => {
            if (g.ti(a))
                throw new g.Hg(8);
            if (!a.seekable || !a.Ng.th)
                throw new g.Hg(70);
            if (0 != c && 1 != c && 2 != c)
                throw new g.Hg(28);
            a.position = a.Ng.th(a, b, c);
            a.Em = [];
            return a.position
        }
        ,
        read: (a, b, c, d, e) => {
            if (0 > d || 0 > e)
                throw new g.Hg(28);
            if (g.ti(a))
                throw new g.Hg(8);
            if (1 === (a.flags & 2097155))
                throw new g.Hg(8);
            if (g.Yg(a.node.mode))
                throw new g.Hg(31);
            if (!a.Ng.read)
                throw new g.Hg(28);
            var f = "undefined" != typeof e;
            if (!f)
                e = a.position;
            else if (!a.seekable)
                throw new g.Hg(70);
            b = a.Ng.read(a, b, c, d, e);
            f || (a.position += b);
            return b
        }
        ,
        write: (a, b, c, d, e, f) => {
            if (0 > d || 0 > e)
                throw new g.Hg(28);
            if (g.ti(a))
                throw new g.Hg(8);
            if (0 === (a.flags & 2097155))
                throw new g.Hg(8);
            if (g.Yg(a.node.mode))
                throw new g.Hg(31);
            if (!a.Ng.write)
                throw new g.Hg(28);
            a.seekable && a.flags & 1024 && g.th(a, 0, 2);
            var h = "undefined" != typeof e;
            if (!h)
                e = a.position;
            else if (!a.seekable)
                throw new g.Hg(70);
            b = a.Ng.write(a, b, c, d, e, f);
            h || (a.position += b);
            return b
        }
        ,
        mi: (a, b, c) => {
            if (g.ti(a))
                throw new g.Hg(8);
            if (0 > b || 0 >= c)
                throw new g.Hg(28);
            if (0 === (a.flags & 2097155))
                throw new g.Hg(8);
            if (!g.isFile(a.node.mode) && !g.Yg(a.node.mode))
                throw new g.Hg(43);
            if (!a.Ng.mi)
                throw new g.Hg(138);
            a.Ng.mi(a, b, c)
        }
        ,
        $h: (a, b, c, d, e) => {
            if (0 !== (d & 2) && 0 === (e & 2) && 2 !== (a.flags & 2097155))
                throw new g.Hg(2);
            if (1 === (a.flags & 2097155))
                throw new g.Hg(2);
            if (!a.Ng.$h)
                throw new g.Hg(43);
            return a.Ng.$h(a, b, c, d, e)
        }
        ,
        ci: (a, b, c, d, e) => a && a.Ng.ci ? a.Ng.ci(a, b, c, d, e) : 0,
        rn: () => 0,
        Fj: (a, b, c) => {
            if (!a.Ng.Fj)
                throw new g.Hg(59);
            return a.Ng.Fj(a, b, c)
        }
        ,
        yn: (a, b={}) => {
            b.flags = b.flags || 0;
            b.encoding = b.encoding || "binary";
            if ("utf8" !== b.encoding && "binary" !== b.encoding)
                throw Error('Invalid encoding type "' + b.encoding + '"');
            var c, d = g.open(a, b.flags);
            a = g.stat(a).size;
            var e = new Uint8Array(a);
            g.read(d, e, 0, a, 0);
            "utf8" === b.encoding ? c = ya(e, 0) : "binary" === b.encoding && (c = e);
            g.close(d);
            return c
        }
        ,
        On: (a, b, c={}) => {
            c.flags = c.flags || 577;
            a = g.open(a, c.flags, c.mode);
            if ("string" == typeof b) {
                var d = new Uint8Array(Ga(b) + 1);
                b = Fa(b, d, 0, d.length);
                g.write(a, d, 0, b, F, c.il)
            } else if (ArrayBuffer.isView(b))
                g.write(a, b, 0, b.byteLength, F, c.il);
            else
                throw Error("Unsupported data type");
            g.close(a)
        }
        ,
        Pi: () => g.mk,
        Mm: a => {
            a = g.Pg(a, {
                rh: !0
            });
            if (null === a.node)
                throw new g.Hg(44);
            if (!g.Yg(a.node.mode))
                throw new g.Hg(54);
            var b = g.Qh(a.node, "x");
            if (b)
                throw new g.Hg(b);
            g.mk = a.path
        }
        ,
        nl: () => {
            g.kh("/tmp");
            g.kh("/home");
            g.kh("/home/web_user")
        }
        ,
        ml: () => {
            g.kh("/dev");
            g.Rj(g.Oh(1, 3), {
                read: () => 0,
                write: (b, c, d, e) => e
            });
            g.$i("/dev/null", g.Oh(1, 3));
            sa.register(g.Oh(5, 0), sa.yl);
            sa.register(g.Oh(6, 0), sa.xl);
            g.$i("/dev/tty", g.Oh(5, 0));
            g.$i("/dev/tty1", g.Oh(6, 0));
            var a = Cc();
            g.Eh("/dev", "random", a);
            g.Eh("/dev", "urandom", a);
            g.kh("/dev/shm");
            g.kh("/dev/shm/tmp")
        }
        ,
        pl: () => {
            g.kh("/proc");
            var a = g.kh("/proc/self");
            g.kh("/proc/self/fd");
            g.Rg({
                Rg: () => {
                    var b = g.createNode(a, "fd", 16895, 73);
                    b.Kg = {
                        Nh: (c, d) => {
                            var e = g.Yh(+d);
                            if (!e)
                                throw new g.Hg(8);
                            c = {
                                parent: null,
                                Rg: {
                                    Jk: "fake"
                                },
                                Kg: {
                                    Rh: () => e.path
                                }
                            };
                            return c.parent = c
                        }
                    };
                    return b
                }
            }, {}, "/proc/self/fd")
        }
        ,
        ql: () => {
            l.stdin ? g.Eh("/dev", "stdin", l.stdin) : g.Ih("/dev/tty", "/dev/stdin");
            l.stdout ? g.Eh("/dev", "stdout", null, l.stdout) : g.Ih("/dev/tty", "/dev/stdout");
            l.stderr ? g.Eh("/dev", "stderr", null, l.stderr) : g.Ih("/dev/tty1", "/dev/stderr");
            g.open("/dev/stdin", 0);
            g.open("/dev/stdout", 1);
            g.open("/dev/stderr", 1)
        }
        ,
        rk: () => {
            g.Hg || (g.Hg = function(a, b) {
                this.node = b;
                this.um = function(c) {
                    this.qh = c
                }
                ;
                this.um(a);
                this.message = "FS error"
            }
            ,
            g.Hg.prototype = Error(),
            g.Hg.prototype.constructor = g.Hg,
            [44].forEach(a => {
                g.wj[a] = new g.Hg(a);
                g.wj[a].stack = "<generic error, no stack>"
            }
            ))
        }
        ,
        Wj: () => {
            g.rk();
            g.uh = Array(4096);
            g.Rg(J, {}, "/");
            g.nl();
            g.ml();
            g.pl();
            g.Gl = {
                MEMFS: J
            }
        }
        ,
        zh: (a, b, c) => {
            g.zh.Dj = !0;
            g.rk();
            l.stdin = a || l.stdin;
            l.stdout = b || l.stdout;
            l.stderr = c || l.stderr;
            g.ql()
        }
        ,
        xn: () => {
            g.zh.Dj = !1;
            for (var a = 0; a < g.streams.length; a++) {
                var b = g.streams[a];
                b && g.close(b)
            }
        }
        ,
        yj: (a, b) => {
            var c = 0;
            a && (c |= 365);
            b && (c |= 146);
            return c
        }
        ,
        Zm: (a, b) => {
            a = g.kj(a, b);
            return a.tj ? a.object : null
        }
        ,
        kj: (a, b) => {
            try {
                var c = g.Pg(a, {
                    rh: !b
                });
                a = c.path
            } catch (e) {}
            var d = {
                Si: !1,
                tj: !1,
                error: 0,
                name: null,
                path: null,
                object: null,
                gm: !1,
                im: null,
                hm: null
            };
            try {
                c = g.Pg(a, {
                    parent: !0
                }),
                d.gm = !0,
                d.im = c.path,
                d.hm = c.node,
                d.name = N.Dh(a),
                c = g.Pg(a, {
                    rh: !b
                }),
                d.tj = !0,
                d.path = c.path,
                d.object = c.node,
                d.name = c.node.name,
                d.Si = "/" === c.path
            } catch (e) {
                d.error = e.qh
            }
            return d
        }
        ,
        Qm: (a, b) => {
            a = "string" == typeof a ? a : g.Fh(a);
            for (b = b.split("/").reverse(); b.length; ) {
                var c = b.pop();
                if (c) {
                    var d = N.Mh(a, c);
                    try {
                        g.kh(d)
                    } catch (e) {}
                    a = d
                }
            }
            return d
        }
        ,
        ol: (a, b, c, d, e) => {
            a = N.Mh("string" == typeof a ? a : g.Fh(a), b);
            return g.create(a, g.yj(d, e))
        }
        ,
        ik: (a, b, c, d, e, f) => {
            var h = b;
            a && (a = "string" == typeof a ? a : g.Fh(a),
            h = b ? N.Mh(a, b) : a);
            a = g.yj(d, e);
            h = g.create(h, a);
            if (c) {
                if ("string" == typeof c) {
                    b = Array(c.length);
                    d = 0;
                    for (e = c.length; d < e; ++d)
                        b[d] = c.charCodeAt(d);
                    c = b
                }
                g.Mi(h, a | 146);
                b = g.open(h, 577);
                g.write(b, c, 0, c.length, 0, f);
                g.close(b);
                g.Mi(h, a)
            }
            return h
        }
        ,
        Eh: (a, b, c, d) => {
            a = N.Mh("string" == typeof a ? a : g.Fh(a), b);
            b = g.yj(!!c, !!d);
            g.Eh.Ij || (g.Eh.Ij = 64);
            var e = g.Oh(g.Eh.Ij++, 0);
            g.Rj(e, {
                open: f => {
                    f.seekable = !1
                }
                ,
                close: () => {
                    d && d.buffer && d.buffer.length && d(10)
                }
                ,
                read: (f, h, n, q) => {
                    for (var u = 0, v = 0; v < q; v++) {
                        try {
                            var A = c()
                        } catch (C) {
                            throw new g.Hg(29);
                        }
                        if (A === F && 0 === u)
                            throw new g.Hg(6);
                        if (null === A || A === F)
                            break;
                        u++;
                        h[n + v] = A
                    }
                    u && (f.node.timestamp = Date.now());
                    return u
                }
                ,
                write: (f, h, n, q) => {
                    for (var u = 0; u < q; u++)
                        try {
                            d(h[n + u])
                        } catch (v) {
                            throw new g.Hg(29);
                        }
                    q && (f.node.timestamp = Date.now());
                    return u
                }
            });
            return g.$i(a, b, e)
        }
        ,
        vj: a => {
            if (a.Fk || a.Yl || a.link || a.Mg)
                return !0;
            if ("undefined" != typeof XMLHttpRequest)
                throw Error("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");
            if (pd)
                try {
                    a.Mg = Ab(pd(a.url), !0),
                    a.Qg = a.Mg.length
                } catch (b) {
                    throw new g.Hg(29);
                }
            else
                throw Error("Cannot load without read() or XMLHttpRequest.");
        }
        ,
        Pm: (a, b, c, d, e) => {
            if ("undefined" != typeof XMLHttpRequest)
                throw "Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc";
            c = {
                Fk: !1,
                url: c
            };
            var f = g.ol(a, b, c, d, e);
            c.Mg ? f.Mg = c.Mg : c.url && (f.Mg = null,
            f.url = c.url);
            Object.defineProperties(f, {
                Qg: {
                    get: function() {
                        return this.Mg.length
                    }
                }
            });
            var h = {};
            Object.keys(f.Ng).forEach(n => {
                var q = f.Ng[n];
                h[n] = function() {
                    g.vj(f);
                    return q.apply(null, arguments)
                }
            }
            );
            h.read = (n, q, u, v, A) => {
                g.vj(f);
                n = n.node.Mg;
                if (A >= n.length)
                    q = 0;
                else {
                    v = Math.min(n.length - A, v);
                    if (n.slice)
                        for (var C = 0; C < v; C++)
                            q[u + C] = n[A + C];
                    else
                        for (C = 0; C < v; C++)
                            q[u + C] = n.get(A + C);
                    q = v
                }
                return q
            }
            ;
            h.$h = () => {
                g.vj(f);
                ia();
                throw new g.Hg(48);
            }
            ;
            f.Ng = h;
            return f
        }
        ,
        Rm: (a, b, c, d, e, f, h, n, q, u) => {
            function v(r) {
                function E(L) {
                    u && u();
                    n || g.ik(a, b, L, d, e, q);
                    f && f();
                    za(C)
                }
                t.Ql(r, A, E, () => {
                    h && h();
                    za(C)
                }
                ) || E(r)
            }
            var A = b ? qa.resolve(N.Mh(a, b)) : a
              , C = "cp " + A;
            Wa(C);
            "string" == typeof c ? Jh(c, r => v(r), h) : v(c)
        }
        ,
        indexedDB: () => window.indexedDB || window.mozIndexedDB || window.webkitIndexedDB || window.msIndexedDB,
        bk: () => "EM_FS_" + window.location.pathname,
        ck: 20,
        ki: "FILE_DATA",
        Cn: (a, b, c) => {
            b = b || ( () => {}
            );
            c = c || ( () => {}
            );
            var d = g.indexedDB();
            try {
                var e = d.open(g.bk(), g.ck)
            } catch (f) {
                return c(f)
            }
            e.onupgradeneeded = () => {
                Ka("creating db");
                e.result.createObjectStore(g.ki)
            }
            ;
            e.onsuccess = () => {
                var f = e.result.transaction([g.ki], "readwrite")
                  , h = f.objectStore(g.ki)
                  , n = 0
                  , q = 0
                  , u = a.length;
                a.forEach(v => {
                    v = h.put(g.kj(v).object.Mg, v);
                    v.onsuccess = () => {
                        n++;
                        n + q == u && (0 == q ? b() : c())
                    }
                    ;
                    v.onerror = () => {
                        q++;
                        n + q == u && (0 == q ? b() : c())
                    }
                }
                );
                f.onerror = c
            }
            ;
            e.onerror = c
        }
        ,
        gn: (a, b, c) => {
            b = b || ( () => {}
            );
            c = c || ( () => {}
            );
            var d = g.indexedDB();
            try {
                var e = d.open(g.bk(), g.ck)
            } catch (f) {
                return c(f)
            }
            e.onupgradeneeded = c;
            e.onsuccess = () => {
                var f = e.result;
                try {
                    var h = f.transaction([g.ki], "readonly")
                } catch (A) {
                    c(A);
                    return
                }
                var n = h.objectStore(g.ki)
                  , q = 0
                  , u = 0
                  , v = a.length;
                a.forEach(A => {
                    var C = n.get(A);
                    C.onsuccess = () => {
                        g.kj(A).tj && g.ii(A);
                        g.ik(N.dirname(A), N.Dh(A), C.result, !0, !0, !0);
                        q++;
                        q + u == v && (0 == u ? b() : c())
                    }
                    ;
                    C.onerror = () => {
                        u++;
                        q + u == v && (0 == u ? b() : c())
                    }
                }
                );
                h.onerror = c
            }
            ;
            e.onerror = c
        }
    }, ba = {
        Jm: 5,
        hl: function(a, b, c) {
            if (N.Gj(b))
                return b;
            if (-100 === a)
                a = g.Pi();
            else {
                a = g.Yh(a);
                if (!a)
                    throw new g.Hg(8);
                a = a.path
            }
            if (0 == b.length) {
                if (!c)
                    throw new g.Hg(44);
                return a
            }
            return N.Mh(a, b)
        },
        Vm: function(a, b, c) {
            try {
                var d = a(b)
            } catch (e) {
                if (e && e.node && N.normalize(b) !== N.normalize(g.Fh(e.node)))
                    return -54;
                throw e;
            }
            m[c >> 2] = d.Bl;
            m[c + 4 >> 2] = 0;
            m[c + 8 >> 2] = d.Ej;
            m[c + 12 >> 2] = d.mode;
            m[c + 16 >> 2] = d.fm;
            m[c + 20 >> 2] = d.uid;
            m[c + 24 >> 2] = d.Ol;
            m[c + 28 >> 2] = d.Bi;
            m[c + 32 >> 2] = 0;
            Y = [d.size >>> 0, (I = d.size,
            1 <= +Math.abs(I) ? 0 < I ? (Math.min(+Math.floor(I / 4294967296), 4294967295) | 0) >>> 0 : ~~+Math.ceil((I - +(~~I >>> 0)) / 4294967296) >>> 0 : 0)];
            m[c + 40 >> 2] = Y[0];
            m[c + 44 >> 2] = Y[1];
            m[c + 48 >> 2] = 4096;
            m[c + 52 >> 2] = d.gl;
            Y = [Math.floor(d.ek.getTime() / 1E3) >>> 0, (I = Math.floor(d.ek.getTime() / 1E3),
            1 <= +Math.abs(I) ? 0 < I ? (Math.min(+Math.floor(I / 4294967296), 4294967295) | 0) >>> 0 : ~~+Math.ceil((I - +(~~I >>> 0)) / 4294967296) >>> 0 : 0)];
            m[c + 56 >> 2] = Y[0];
            m[c + 60 >> 2] = Y[1];
            m[c + 64 >> 2] = 0;
            Y = [Math.floor(d.Kk.getTime() / 1E3) >>> 0, (I = Math.floor(d.Kk.getTime() / 1E3),
            1 <= +Math.abs(I) ? 0 < I ? (Math.min(+Math.floor(I / 4294967296), 4294967295) | 0) >>> 0 : ~~+Math.ceil((I - +(~~I >>> 0)) / 4294967296) >>> 0 : 0)];
            m[c + 72 >> 2] = Y[0];
            m[c + 76 >> 2] = Y[1];
            m[c + 80 >> 2] = 0;
            Y = [Math.floor(d.kk.getTime() / 1E3) >>> 0, (I = Math.floor(d.kk.getTime() / 1E3),
            1 <= +Math.abs(I) ? 0 < I ? (Math.min(+Math.floor(I / 4294967296), 4294967295) | 0) >>> 0 : ~~+Math.ceil((I - +(~~I >>> 0)) / 4294967296) >>> 0 : 0)];
            m[c + 88 >> 2] = Y[0];
            m[c + 92 >> 2] = Y[1];
            m[c + 96 >> 2] = 0;
            Y = [d.Ej >>> 0, (I = d.Ej,
            1 <= +Math.abs(I) ? 0 < I ? (Math.min(+Math.floor(I / 4294967296), 4294967295) | 0) >>> 0 : ~~+Math.ceil((I - +(~~I >>> 0)) / 4294967296) >>> 0 : 0)];
            m[c + 104 >> 2] = Y[0];
            m[c + 108 >> 2] = Y[1];
            return 0
        },
        Um: function(a, b, c, d, e) {
            g.ci(b, O.slice(a, a + c), e, c, d)
        },
        ji: F,
        get: function() {
            ba.ji += 4;
            return m[ba.ji - 4 >> 2]
        },
        Nl: function(a) {
            return x(a)
        },
        Zh: function(a) {
            a = g.Yh(a);
            if (!a)
                throw new g.Hg(8);
            return a
        }
    };
    var Bb = () => performance.now();
    var t = {
        Jg: {
            Tj: !1,
            Hh: null,
            method: "",
            Vh: 0,
            Wh: null,
            lj: 0,
            fj: 0,
            gj: 0,
            pj: 0,
            Pk: [],
            pause: function() {
                t.Jg.Hh = null;
                t.Jg.Vh++
            },
            resume: function() {
                t.Jg.Vh++;
                var a = t.Jg.fj
                  , b = t.Jg.gj
                  , c = t.Jg.Wh;
                t.Jg.Wh = null;
                Fc(c, 0, !1, t.Jg.lj, !0);
                Ja(a, b);
                t.Jg.Hh()
            },
            Gm: function() {
                if (l.setStatus) {
                    var a = l.statusMessage || "Please wait..."
                      , b = t.Jg.Sj
                      , c = t.Jg.Wm;
                    b ? b < c ? l.setStatus(a + " (" + (c - b) + "/" + c + ")") : l.setStatus(a) : l.setStatus("")
                }
            },
            sm: function(a) {
                Aa || l.preMainLoop && !1 === l.preMainLoop() || ($a(a),
                l.postMainLoop && l.postMainLoop())
            }
        },
        ui: !1,
        Nj: !1,
        Ik: [],
        Nn: [],
        zh: function() {
            function a() {
                t.Nj = document.pointerLockElement === l.canvas || document.mozPointerLockElement === l.canvas || document.webkitPointerLockElement === l.canvas || document.msPointerLockElement === l.canvas
            }
            l.preloadPlugins || (l.preloadPlugins = []);
            if (!t.Vl) {
                t.Vl = !0;
                try {
                    t.Qi = !0
                } catch (c) {
                    t.Qi = !1,
                    ha("warning: no blob constructor, cannot create blobs with mimetypes")
                }
                t.BlobBuilder = "undefined" != typeof MozBlobBuilder ? MozBlobBuilder : "undefined" != typeof WebKitBlobBuilder ? WebKitBlobBuilder : t.Qi ? null : ha("warning: no BlobBuilder");
                t.Ki = "undefined" != typeof window ? window.URL ? window.URL : window.webkitURL : F;
                l.Lk || "undefined" != typeof t.Ki || (ha("warning: Browser does not support creating object URLs. Built-in browser image decoding will not be available."),
                l.Lk = !0);
                l.preloadPlugins.push({
                    canHandle: function(c) {
                        return !l.Lk && /\.(jpg|jpeg|png|bmp)$/i.test(c)
                    },
                    handle: function(c, d, e, f) {
                        var h = null;
                        if (t.Qi)
                            try {
                                h = new Blob([c],{
                                    type: t.xj(d)
                                }),
                                h.size !== c.length && (h = new Blob([(new Uint8Array(c)).buffer],{
                                    type: t.xj(d)
                                }))
                            } catch (u) {
                                La("Blob constructor present but fails: " + u + "; falling back to blob builder")
                            }
                        h || (h = new t.BlobBuilder,
                        h.append((new Uint8Array(c)).buffer),
                        h = h.getBlob());
                        var n = t.Ki.createObjectURL(h)
                          , q = new Image;
                        q.onload = () => {
                            q.complete || ia("Image " + d + " could not be decoded");
                            var u = document.createElement("canvas");
                            u.width = q.width;
                            u.height = q.height;
                            u.getContext("2d").drawImage(q, 0, 0);
                            t.Ki.revokeObjectURL(n);
                            e && e(c)
                        }
                        ;
                        q.onerror = () => {
                            Ka("Image " + n + " could not be decoded");
                            f && f()
                        }
                        ;
                        q.src = n
                    }
                });
                l.preloadPlugins.push({
                    canHandle: function(c) {
                        return !l.sn && c.substr(-4) in {
                            ".ogg": 1,
                            ".wav": 1,
                            ".mp3": 1
                        }
                    },
                    handle: function(c, d, e, f) {
                        function h() {
                            q || (q = !0,
                            e && e(c))
                        }
                        function n() {
                            q || (q = !0,
                            new Audio,
                            f && f())
                        }
                        var q = !1;
                        if (t.Qi) {
                            try {
                                var u = new Blob([c],{
                                    type: t.xj(d)
                                })
                            } catch (A) {
                                return n()
                            }
                            u = t.Ki.createObjectURL(u);
                            var v = new Audio;
                            v.addEventListener("canplaythrough", () => h(v), !1);
                            v.onerror = function() {
                                if (!q) {
                                    ha("warning: browser could not fully decode audio " + d + ", trying slower base64 approach");
                                    for (var A = "", C = 0, r = 0, E = 0; E < c.length; E++)
                                        for (C = C << 8 | c[E],
                                        r += 8; 6 <= r; ) {
                                            var L = C >> r - 6 & 63;
                                            r -= 6;
                                            A += "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"[L]
                                        }
                                    2 == r ? (A += "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"[(C & 3) << 4],
                                    A += "==") : 4 == r && (A += "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"[(C & 15) << 2],
                                    A += "=");
                                    v.src = "data:audio/x-" + d.substr(-3) + ";base64," + A;
                                    h(v)
                                }
                            }
                            ;
                            v.src = u;
                            Gc(function() {
                                h(v)
                            }, 1E4)
                        } else
                            return n()
                    }
                });
                var b = l.canvas;
                b && (b.requestPointerLock = b.requestPointerLock || b.mozRequestPointerLock || b.webkitRequestPointerLock || b.msRequestPointerLock || ( () => {}
                ),
                b.exitPointerLock = document.exitPointerLock || document.mozExitPointerLock || document.webkitExitPointerLock || document.msExitPointerLock || ( () => {}
                ),
                b.exitPointerLock = b.exitPointerLock.bind(document),
                document.addEventListener("pointerlockchange", a, !1),
                document.addEventListener("mozpointerlockchange", a, !1),
                document.addEventListener("webkitpointerlockchange", a, !1),
                document.addEventListener("mspointerlockchange", a, !1),
                l.elementPointerLock && b.addEventListener("click", c => {
                    !t.Nj && l.canvas.requestPointerLock && (l.canvas.requestPointerLock(),
                    c.preventDefault())
                }
                , !1))
            }
        },
        Ql: function(a, b, c, d) {
            t.zh();
            var e = !1;
            l.preloadPlugins.forEach(function(f) {
                !e && f.canHandle(b) && (f.handle(a, b, c, d),
                e = !0)
            });
            return e
        },
        oi: function(a, b, c, d) {
            if (b && l.oh && a == l.canvas)
                return l.oh;
            var e;
            if (b) {
                var f = {
                    antialias: !1,
                    alpha: !1,
                    Jj: 2
                };
                if (d)
                    for (var h in d)
                        f[h] = d[h];
                if ("undefined" != typeof p && (e = p.oi(a, f)))
                    var n = p.getContext(e).Ch
            } else
                n = a.getContext("2d");
            if (!n)
                return null;
            c && (b || "undefined" == typeof k || ia("cannot set in module if GLctx is used, but we are a non-GL context that would replace it"),
            l.oh = n,
            b && p.wi(e),
            l.Hm = b,
            t.Ik.forEach(function(q) {
                q()
            }),
            t.zh());
            return n
        },
        Sm: function() {},
        wk: !1,
        Ui: F,
        gi: F,
        requestFullscreen: function(a, b) {
            function c() {
                t.ui = !1;
                var f = d.parentNode;
                (document.fullscreenElement || document.mozFullScreenElement || document.msFullscreenElement || document.webkitFullscreenElement || document.webkitCurrentFullScreenElement) === f ? (d.exitFullscreen = t.exitFullscreen,
                t.Ui && d.requestPointerLock(),
                t.ui = !0,
                t.gi ? t.vm() : t.Ii(d)) : (f.parentNode.insertBefore(d, f),
                f.parentNode.removeChild(f),
                t.gi ? t.wm() : t.Ii(d));
                if (l.onFullScreen)
                    l.onFullScreen(t.ui);
                if (l.onFullscreen)
                    l.onFullscreen(t.ui)
            }
            t.Ui = a;
            t.gi = b;
            "undefined" == typeof t.Ui && (t.Ui = !0);
            "undefined" == typeof t.gi && (t.gi = !1);
            var d = l.canvas;
            t.wk || (t.wk = !0,
            document.addEventListener("fullscreenchange", c, !1),
            document.addEventListener("mozfullscreenchange", c, !1),
            document.addEventListener("webkitfullscreenchange", c, !1),
            document.addEventListener("MSFullscreenChange", c, !1));
            var e = document.createElement("div");
            d.parentNode.insertBefore(e, d);
            e.appendChild(d);
            e.requestFullscreen = e.requestFullscreen || e.mozRequestFullScreen || e.msRequestFullscreen || (e.webkitRequestFullscreen ? () => e.webkitRequestFullscreen(Element.ALLOW_KEYBOARD_INPUT) : null) || (e.webkitRequestFullScreen ? () => e.webkitRequestFullScreen(Element.ALLOW_KEYBOARD_INPUT) : null);
            e.requestFullscreen()
        },
        exitFullscreen: function() {
            if (!t.ui)
                return !1;
            (document.exitFullscreen || document.cancelFullScreen || document.mozCancelFullScreen || document.msExitFullscreen || document.webkitCancelFullScreen || function() {}
            ).apply(document, []);
            return !0
        },
        di: 0,
        Fl: function(a) {
            var b = Date.now();
            if (0 === t.di)
                t.di = b + 1E3 / 60;
            else
                for (; b + 2 >= t.di; )
                    t.di += 1E3 / 60;
            setTimeout(a, Math.max(t.di - b, 0))
        },
        requestAnimationFrame: function(a) {
            if ("function" == typeof requestAnimationFrame)
                requestAnimationFrame(a);
            else {
                var b = t.Fl;
                b(a)
            }
        },
        Bn: function(a) {
            return Gc(a)
        },
        An: function(a) {
            return t.requestAnimationFrame(function() {
                $a(a)
            })
        },
        xj: function(a) {
            return {
                jpg: "image/jpeg",
                jpeg: "image/jpeg",
                png: "image/png",
                bmp: "image/bmp",
                ogg: "audio/ogg",
                wav: "audio/wav",
                mp3: "audio/mpeg"
            }[a.substr(a.lastIndexOf(".") + 1)]
        },
        getUserMedia: function(a) {
            window.getUserMedia || (window.getUserMedia = navigator.getUserMedia || navigator.mozGetUserMedia);
            window.getUserMedia(a)
        },
        Kl: function(a) {
            return a.movementX || a.mozMovementX || a.webkitMovementX || 0
        },
        Ll: function(a) {
            return a.movementY || a.mozMovementY || a.webkitMovementY || 0
        },
        bn: function(a) {
            switch (a.type) {
            case "DOMMouseScroll":
                var b = a.detail / 3;
                break;
            case "mousewheel":
                b = a.wheelDelta / 120;
                break;
            case "wheel":
                b = a.deltaY;
                switch (a.deltaMode) {
                case 0:
                    b /= 100;
                    break;
                case 1:
                    b /= 3;
                    break;
                case 2:
                    b *= 80;
                    break;
                default:
                    throw "unrecognized mouse wheel delta mode: " + a.deltaMode;
                }
                break;
            default:
                throw "unrecognized mouse wheel event: " + a.type;
            }
            return b
        },
        ai: 0,
        bi: 0,
        zi: 0,
        Ai: 0,
        touches: {},
        Hk: {},
        Lm: function(a) {
            if (t.Nj)
                "mousemove" != a.type && "mozMovementX" in a ? t.zi = t.Ai = 0 : (t.zi = t.Kl(a),
                t.Ai = t.Ll(a)),
                "undefined" != typeof SDL ? (t.ai = SDL.ai + t.zi,
                t.bi = SDL.bi + t.Ai) : (t.ai += t.zi,
                t.bi += t.Ai);
            else {
                var b = l.canvas.getBoundingClientRect()
                  , c = l.canvas.width
                  , d = l.canvas.height
                  , e = "undefined" != typeof window.scrollX ? window.scrollX : window.pageXOffset
                  , f = "undefined" != typeof window.scrollY ? window.scrollY : window.pageYOffset;
                if ("touchstart" === a.type || "touchend" === a.type || "touchmove" === a.type) {
                    var h = a.Fn;
                    if (h !== F)
                        if (e = h.pageX - (e + b.left),
                        f = h.pageY - (f + b.top),
                        e *= c / b.width,
                        f *= d / b.height,
                        b = {
                            x: e,
                            y: f
                        },
                        "touchstart" === a.type)
                            t.Hk[h.identifier] = b,
                            t.touches[h.identifier] = b;
                        else if ("touchend" === a.type || "touchmove" === a.type)
                            (a = t.touches[h.identifier]) || (a = b),
                            t.Hk[h.identifier] = a,
                            t.touches[h.identifier] = b
                } else
                    h = a.pageX - (e + b.left),
                    a = a.pageY - (f + b.top),
                    h *= c / b.width,
                    a *= d / b.height,
                    t.zi = h - t.ai,
                    t.Ai = a - t.bi,
                    t.ai = h,
                    t.bi = a
            }
        },
        rm: [],
        $j: function() {
            var a = l.canvas;
            t.rm.forEach(function(b) {
                b(a.width, a.height)
            })
        },
        tm: function(a, b, c) {
            t.Ii(l.canvas, a, b);
            c || t.$j()
        },
        Mn: 0,
        Ln: 0,
        vm: function() {
            "undefined" != typeof SDL && (m[SDL.screen >> 2] = D[SDL.screen >> 2] | 8388608);
            t.Ii(l.canvas);
            t.$j()
        },
        wm: function() {
            "undefined" != typeof SDL && (m[SDL.screen >> 2] = D[SDL.screen >> 2] & -8388609);
            t.Ii(l.canvas);
            t.$j()
        },
        Ii: function(a, b, c) {
            b && c ? (a.Im = b,
            a.Rl = c) : (b = a.Im,
            c = a.Rl);
            var d = b
              , e = c;
            l.forcedAspectRatio && 0 < l.forcedAspectRatio && (d / e < l.forcedAspectRatio ? d = Math.round(e * l.forcedAspectRatio) : e = Math.round(d / l.forcedAspectRatio));
            if ((document.fullscreenElement || document.mozFullScreenElement || document.msFullscreenElement || document.webkitFullscreenElement || document.webkitCurrentFullScreenElement) === a.parentNode && "undefined" != typeof screen) {
                var f = Math.min(screen.width / d, screen.height / e);
                d = Math.round(d * f);
                e = Math.round(e * f)
            }
            t.gi ? (a.width != d && (a.width = d),
            a.height != e && (a.height = e),
            "undefined" != typeof a.style && (a.style.removeProperty("width"),
            a.style.removeProperty("height"))) : (a.width != b && (a.width = b),
            a.height != c && (a.height = c),
            "undefined" != typeof a.style && (d != b || e != c ? (a.style.setProperty("width", d + "px", "important"),
            a.style.setProperty("height", e + "px", "important")) : (a.style.removeProperty("width"),
            a.style.removeProperty("height"))))
        }
    }
      , z = {
        errorCode: 12288,
        rj: !1,
        Wg: 0,
        Oi: 0,
        Ni: 0,
        Vg: {
            alpha: !1,
            depth: !1,
            stencil: !1,
            antialias: !1
        },
        hi: {},
        Lg: function(a) {
            z.errorCode = a
        },
        jl: function(a, b, c, d, e) {
            if (62E3 != a)
                return z.Lg(12296),
                0;
            if (b)
                for (; ; ) {
                    a = m[b >> 2];
                    if (12321 == a)
                        z.Vg.alpha = 0 < m[b + 4 >> 2];
                    else if (12325 == a)
                        z.Vg.depth = 0 < m[b + 4 >> 2];
                    else if (12326 == a)
                        z.Vg.stencil = 0 < m[b + 4 >> 2];
                    else if (12337 == a)
                        a = m[b + 4 >> 2],
                        z.Vg.antialias = 0 < a;
                    else if (12338 == a)
                        a = m[b + 4 >> 2],
                        z.Vg.antialias = 1 == a;
                    else if (12544 == a)
                        z.Vg.hn = 12547 != m[b + 4 >> 2];
                    else if (12344 == a)
                        break;
                    b += 8
                }
            if (!(c && d || e))
                return z.Lg(12300),
                0;
            e && (m[e >> 2] = 1);
            c && 0 < d && (m[c >> 2] = 62002);
            z.Lg(12288);
            return 1
        }
    }
      , p = {
        counter: 1,
        Kh: [],
        Og: [],
        si: [],
        fi: [],
        Sh: [],
        $g: [],
        xh: [],
        nh: [],
        tn: {},
        Ug: [],
        mh: [],
        Gi: [],
        Jh: [],
        hi: {},
        Uk: {},
        Fm: 4,
        Ig: function(a) {
            p.Hj || (p.Hj = a)
        },
        Xh: function(a) {
            for (var b = p.counter++, c = a.length; c < b; c++)
                a[c] = null;
            return b
        },
        Ml: function(a, b, c, d) {
            a = "";
            for (var e = 0; e < b; ++e) {
                var f = d ? m[d + 4 * e >> 2] : -1;
                a += x(m[c + 4 * e >> 2], 0 > f ? F : f)
            }
            return a
        },
        oi: function(a, b) {
            a.yk || (a.yk = a.getContext,
            a.getContext = function(d, e) {
                e = a.yk(d, e);
                return "webgl" == d == e instanceof WebGLRenderingContext ? e : null
            }
            );
            var c = a.getContext("webgl2", b);
            return c ? p.lm(c, b) : 0
        },
        lm: function(a, b) {
            var c = p.Xh(p.nh)
              , d = {
                cn: c,
                attributes: b,
                version: b.Jj,
                Ch: a
            };
            a.canvas && (a.canvas.li = d);
            p.nh[c] = d;
            ("undefined" == typeof b.qk || b.qk) && p.Tl(d);
            return c
        },
        wi: function(a) {
            p.Wg = p.nh[a];
            l.oh = k = p.Wg && p.Wg.Ch;
            return !(a && !k)
        },
        getContext: function(a) {
            return p.nh[a]
        },
        Al: function(a) {
            p.Wg === p.nh[a] && (p.Wg = null);
            "object" == typeof w && w.om(p.nh[a].Ch.canvas);
            p.nh[a] && p.nh[a].Ch.canvas && (p.nh[a].Ch.canvas.li = F);
            p.nh[a] = null
        },
        Tl: function(a) {
            a || (a = p.Wg);
            if (!a.Ul) {
                a.Ul = !0;
                var b = a.Ch;
                b.Tm = b.getExtension("WEBGL_draw_instanced_base_vertex_base_instance");
                b.kn = b.getExtension("WEBGL_multi_draw_instanced_base_vertex_base_instance");
                2 <= a.version && (b.dh = b.getExtension("EXT_disjoint_timer_query_webgl2"));
                if (2 > a.version || !b.dh)
                    b.dh = b.getExtension("EXT_disjoint_timer_query");
                b.qn = b.getExtension("WEBGL_multi_draw");
                (b.getSupportedExtensions() || []).forEach(function(c) {
                    c.includes("lose_context") || c.includes("debug") || b.getExtension(c)
                })
            }
        }
    }
      , Cb = []
      , w = {
        Cj: 0,
        nm: function() {
            for (var a = w.ih.length - 1; 0 <= a; --a)
                w.jj(a);
            w.ih = [];
            w.hh = []
        },
        mm: function() {
            w.pm || (Zh.push(w.nm),
            w.pm = !0)
        },
        hh: [],
        nk: function(a, b, c) {
            function d(h, n) {
                if (h.length != n.length)
                    return !1;
                for (var q in h)
                    if (h[q] != n[q])
                        return !1;
                return !0
            }
            for (var e in w.hh) {
                var f = w.hh[e];
                if (f.Xj == a && d(f.dk, c))
                    return
            }
            w.hh.push({
                Xj: a,
                Ok: b,
                dk: c
            });
            w.hh.sort(function(h, n) {
                return h.Ok < n.Ok
            })
        },
        Sk: function(a) {
            for (var b = 0; b < w.hh.length; ++b)
                w.hh[b].Xj == a && (w.hh.splice(b, 1),
                --b)
        },
        mj: function() {
            return w.Cj && w.sl.ni
        },
        Tk: function() {
            if (w.mj())
                for (var a = 0; a < w.hh.length; ++a) {
                    var b = w.hh[a];
                    w.hh.splice(a, 1);
                    --a;
                    b.Xj.apply(null, b.dk)
                }
        },
        ih: [],
        om: function(a, b) {
            for (var c = 0; c < w.ih.length; ++c)
                w.ih[c].target != a || b && b != w.ih[c].Xg || w.jj(c--)
        },
        jj: function(a) {
            var b = w.ih[a];
            b.target.removeEventListener(b.Xg, b.Dl, b.fh);
            w.ih.splice(a, 1)
        },
        lh: function(a) {
            function b(d) {
                ++w.Cj;
                w.sl = a;
                w.Tk();
                a.jh(d);
                w.Tk();
                --w.Cj
            }
            if (a.gh)
                a.Dl = b,
                a.target.addEventListener(a.Xg, b, a.fh),
                w.ih.push(a),
                w.mm();
            else
                for (var c = 0; c < w.ih.length; ++c)
                    w.ih[c].target == a.target && w.ih[c].Xg == a.Xg && w.jj(c--)
        },
        zj: function(a) {
            return a ? a == window ? "#window" : a == screen ? "#screen" : a && a.nodeName ? a.nodeName : "" : ""
        },
        fullscreenEnabled: function() {
            return document.fullscreenEnabled || document.webkitFullscreenEnabled
        }
    }
      , bb = {}
      , ab = [0, document, window]
      , Da = []
      , S = {
        ak: [],
        bh: function(a, b) {
            D[a >> 2] = b;
            D[a + 4 >> 2] = b / 4294967296 | 0
        },
        openDatabase: function(a, b, c, d) {
            try {
                var e = indexedDB.open(a, b)
            } catch (f) {
                return d(f)
            }
            e.onupgradeneeded = f => {
                f = f.target.result;
                f.objectStoreNames.contains("FILES") && f.deleteObjectStore("FILES");
                f.createObjectStore("FILES")
            }
            ;
            e.onsuccess = f => c(f.target.result);
            e.onerror = f => d(f)
        },
        Wj: function() {
            S.openDatabase("emscripten_filesystem", 1, a => {
                S.pi = a;
                za("library_fetch_init")
            }
            , () => {
                S.pi = !1;
                za("library_fetch_init")
            }
            );
            "undefined" != typeof ENVIRONMENT_IS_FETCH_WORKER && ENVIRONMENT_IS_FETCH_WORKER || Wa("library_fetch_init")
        }
    }
      , $h = ["default", "low-power", "high-performance"]
      , Kb = {}
      , Xc = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
      , Yc = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    Object.defineProperties(Tb.prototype, {
        read: {
            get: function() {
                return 365 === (this.mode & 365)
            },
            set: function(a) {
                a ? this.mode |= 365 : this.mode &= -366
            }
        },
        write: {
            get: function() {
                return 146 === (this.mode & 146)
            },
            set: function(a) {
                a ? this.mode |= 146 : this.mode &= -147
            }
        },
        Yl: {
            get: function() {
                return g.Yg(this.mode)
            }
        },
        Fk: {
            get: function() {
                return g.Ri(this.mode)
            }
        }
    });
    g.dl = Tb;
    g.Wj();
    l.requestFullscreen = function(a, b) {
        t.requestFullscreen(a, b)
    }
    ;
    l.requestAnimationFrame = function(a) {
        t.requestAnimationFrame(a)
    }
    ;
    l.setCanvasSize = function(a, b, c) {
        t.tm(a, b, c)
    }
    ;
    l.pauseMainLoop = function() {
        t.Jg.pause()
    }
    ;
    l.resumeMainLoop = function() {
        t.Jg.resume()
    }
    ;
    l.getUserMedia = function() {
        t.getUserMedia()
    }
    ;
    l.createContext = function(a, b, c, d) {
        return t.oi(a, b, c, d)
    }
    ;
    for (var k, Sb = 0; 32 > Sb; ++Sb)
        Da.push(Array(Sb));
    S.Wj();
    var ai = {
        N: function(a, b, c) {
            ba.ji = c;
            try {
                var d = ba.Zh(a);
                switch (b) {
                case 0:
                    var e = ba.get();
                    return 0 > e ? -28 : g.jk(d, e).ri;
                case 1:
                case 2:
                    return 0;
                case 3:
                    return d.flags;
                case 4:
                    return e = ba.get(),
                    d.flags |= e,
                    0;
                case 5:
                    return e = ba.get(),
                    Ba[e + 0 >> 1] = 2,
                    0;
                case 6:
                case 7:
                    return 0;
                case 16:
                case 8:
                    return -28;
                case 9:
                    return -1;
                default:
                    return -28
                }
            } catch (f) {
                if ("undefined" == typeof g || !(f instanceof g.Hg))
                    throw f;
                return -f.qh
            }
        },
        La: function(a, b, c) {
            ba.ji = c;
            try {
                var d = ba.Zh(a);
                switch (b) {
                case 21509:
                case 21505:
                    return d.Sg ? 0 : -59;
                case 21510:
                case 21511:
                case 21512:
                case 21506:
                case 21507:
                case 21508:
                    return d.Sg ? 0 : -59;
                case 21519:
                    if (!d.Sg)
                        return -59;
                    var e = ba.get();
                    return m[e >> 2] = 0;
                case 21520:
                    return d.Sg ? -28 : -59;
                case 21531:
                    return e = ba.get(),
                    g.Fj(d, b, e);
                case 21523:
                    return d.Sg ? 0 : -59;
                case 21524:
                    return d.Sg ? 0 : -59;
                default:
                    ia("bad ioctl syscall " + b)
                }
            } catch (f) {
                if ("undefined" == typeof g || !(f instanceof g.Hg))
                    throw f;
                return -f.qh
            }
        },
        Na: function(a, b, c, d) {
            ba.ji = d;
            try {
                b = ba.Nl(b);
                b = ba.hl(a, b);
                var e = d ? ba.get() : 0;
                return g.open(b, c, e).ri
            } catch (f) {
                if ("undefined" == typeof g || !(f instanceof g.Hg))
                    throw f;
                return -f.qh
            }
        },
        O: function() {
            return Date.now()
        },
        e: function(a) {
            delete S.ak[a - 1]
        },
        Oa: function() {
            return !0
        },
        b: function() {
            ia("")
        },
        Ca: function(a) {
            if (12448 == a)
                return z.Lg(12288),
                1;
            z.Lg(12300);
            return 0
        },
        Cc: function(a, b, c, d, e) {
            return z.jl(a, b, c, d, e)
        },
        gc: function(a, b, c, d) {
            if (62E3 != a)
                return z.Lg(12296),
                0;
            for (a = 1; ; ) {
                b = m[d >> 2];
                if (12440 == b)
                    a = m[d + 4 >> 2];
                else if (12344 == b)
                    break;
                else
                    return z.Lg(12292),
                    0;
                d += 8
            }
            if (2 > a || 3 < a)
                return z.Lg(12293),
                0;
            z.Vg.Jj = a - 1;
            z.Vg.am = 0;
            z.context = p.oi(l.canvas, z.Vg);
            if (0 != z.context)
                return z.Lg(12288),
                p.wi(z.context),
                l.Hm = !0,
                t.Ik.forEach(function(e) {
                    e()
                }),
                p.wi(null),
                62004;
            z.Lg(12297);
            return 0
        },
        Lb: function(a, b) {
            if (62E3 != a)
                return z.Lg(12296),
                0;
            if (62002 != b)
                return z.Lg(12293),
                0;
            z.Lg(12288);
            return 62006
        },
        Xb: function(a, b) {
            if (62E3 != a)
                return z.Lg(12296),
                0;
            if (62004 != b)
                return z.Lg(12294),
                0;
            p.Al(z.context);
            z.Lg(12288);
            z.Wg == b && (z.Wg = 0);
            return 1
        },
        Ab: function(a, b) {
            if (62E3 != a)
                return z.Lg(12296),
                0;
            if (62006 != b)
                return z.Lg(12301),
                1;
            z.Oi == b && (z.Oi = 0);
            z.Ni == b && (z.Ni = 0);
            z.Lg(12288);
            return 1
        },
        rc: function(a, b, c, d) {
            if (62E3 != a)
                return z.Lg(12296),
                0;
            if (62002 != b)
                return z.Lg(12293),
                0;
            if (!d)
                return z.Lg(12300),
                0;
            z.Lg(12288);
            switch (c) {
            case 12320:
                return m[d >> 2] = z.Vg.alpha ? 32 : 24,
                1;
            case 12321:
                return m[d >> 2] = z.Vg.alpha ? 8 : 0,
                1;
            case 12322:
                return m[d >> 2] = 8,
                1;
            case 12323:
                return m[d >> 2] = 8,
                1;
            case 12324:
                return m[d >> 2] = 8,
                1;
            case 12325:
                return m[d >> 2] = z.Vg.depth ? 24 : 0,
                1;
            case 12326:
                return m[d >> 2] = z.Vg.stencil ? 8 : 0,
                1;
            case 12327:
                return m[d >> 2] = 12344,
                1;
            case 12328:
                return m[d >> 2] = 62002,
                1;
            case 12329:
                return m[d >> 2] = 0,
                1;
            case 12330:
                return m[d >> 2] = 4096,
                1;
            case 12331:
                return m[d >> 2] = 16777216,
                1;
            case 12332:
                return m[d >> 2] = 4096,
                1;
            case 12333:
                return m[d >> 2] = 0,
                1;
            case 12334:
                return m[d >> 2] = 0,
                1;
            case 12335:
                return m[d >> 2] = 12344,
                1;
            case 12337:
                return m[d >> 2] = z.Vg.antialias ? 4 : 0,
                1;
            case 12338:
                return m[d >> 2] = z.Vg.antialias ? 1 : 0,
                1;
            case 12339:
                return m[d >> 2] = 4,
                1;
            case 12340:
                return m[d >> 2] = 12344,
                1;
            case 12341:
            case 12342:
            case 12343:
                return m[d >> 2] = -1,
                1;
            case 12345:
            case 12346:
                return m[d >> 2] = 0,
                1;
            case 12347:
                return m[d >> 2] = 0,
                1;
            case 12348:
                return m[d >> 2] = 1;
            case 12349:
            case 12350:
                return m[d >> 2] = 0,
                1;
            case 12351:
                return m[d >> 2] = 12430,
                1;
            case 12352:
                return m[d >> 2] = 4,
                1;
            case 12354:
                return m[d >> 2] = 0,
                1;
            default:
                return z.Lg(12292),
                0
            }
        },
        P: function() {
            z.Lg(12288);
            return 62E3
        },
        Aa: function() {
            return z.errorCode
        },
        Yc: function(a, b, c) {
            if (62E3 != a)
                return z.Lg(12296),
                0;
            b && (m[b >> 2] = 1);
            c && (m[c >> 2] = 4);
            z.rj = !0;
            z.Lg(12288);
            return 1
        },
        pb: function(a, b, c, d) {
            if (62E3 != a)
                return z.Lg(12296),
                0;
            if (0 != d && 62004 != d)
                return z.Lg(12294),
                0;
            if (0 != c && 62006 != c || 0 != b && 62006 != b)
                return z.Lg(12301),
                0;
            p.wi(d ? z.context : null);
            z.Wg = d;
            z.Ni = b;
            z.Oi = c;
            z.Lg(12288);
            return 1
        },
        Ba: function(a, b) {
            if (62E3 != a)
                return z.Lg(12296),
                0;
            z.Lg(12288);
            if (z.hi[b])
                return z.hi[b];
            switch (b) {
            case 12371:
                a = xa("Emscripten");
                break;
            case 12372:
                a = xa("1.4 Emscripten EGL");
                break;
            case 12373:
                a = xa("");
                break;
            case 12429:
                a = xa("OpenGL_ES");
                break;
            default:
                return z.Lg(12300),
                0
            }
            return z.hi[b] = a
        },
        eb: function() {
            if (z.rj)
                if (l.oh)
                    if (l.oh.isContextLost())
                        z.Lg(12302);
                    else
                        return z.Lg(12288),
                        1;
                else
                    z.Lg(12290);
            else
                z.Lg(12289);
            return 0
        },
        Va: function(a, b) {
            if (62E3 != a)
                return z.Lg(12296),
                0;
            0 == b ? Ja(0, 0) : Ja(1, b);
            z.Lg(12288);
            return 1
        },
        Nc: function(a) {
            if (62E3 != a)
                return z.Lg(12296),
                0;
            z.Wg = 0;
            z.Oi = 0;
            z.Ni = 0;
            z.rj = !1;
            z.Lg(12288);
            return 1
        },
        Ea: function() {
            z.Lg(12288);
            return 1
        },
        Ma: function() {
            z.Lg(12288);
            return 1
        },
        c: Ic,
        a: Ic,
        d: function(a, b, c) {
            b = Hc(b, c);
            return Jc[a].apply(null, b)
        },
        sa: function() {
            if (!w.fullscreenEnabled())
                return -1;
            w.Sk(Eb);
            var a = ab[1];
            if (a.exitFullscreen)
                a.fullscreenElement && a.exitFullscreen();
            else if (a.webkitExitFullscreen)
                a.webkitFullscreenElement && a.webkitExitFullscreen();
            else
                return -1;
            return 0
        },
        xa: function() {
            w.Sk(Fb);
            if (document.exitPointerLock)
                document.exitPointerLock();
            else if (document.cm)
                document.cm();
            else
                return -1;
            return 0
        },
        Ve: function() {
            throw "unwind";
        },
        h: function() {
            return devicePixelRatio
        },
        f: function(a, b, c) {
            a = ea(a);
            if (!a)
                return -4;
            a = cb(a);
            ja[b >> 3] = a.width;
            ja[c >> 3] = a.height;
            return 0
        },
        Wd: function(a, b) {
            if (0 > a || a >= w.Ti.length)
                return -5;
            if (!w.Ti[a])
                return -7;
            Nc(b, w.Ti[a]);
            return 0
        },
        m: Bb,
        fe: function() {
            return w.Ti.length
        },
        ya: function(a, b) {
            m[a >> 2] = screen.width;
            m[b >> 2] = screen.height
        },
        X: function(a) {
            k.activeTexture(a)
        },
        W: function(a, b) {
            k.attachShader(p.Og[a], p.$g[b])
        },
        Kc: function(a, b) {
            k.beginQuery(a, p.Ug[b])
        },
        ma: function(a, b) {
            k.dh.beginQueryEXT(a, p.Ug[b])
        },
        pc: function(a) {
            k.beginTransformFeedback(a)
        },
        V: function(a, b, c) {
            k.bindAttribLocation(p.Og[a], b, x(c))
        },
        U: function(a, b) {
            35051 == a ? k.qj = b : 35052 == a && (k.ph = b);
            k.bindBuffer(a, p.Kh[b])
        },
        mc: function(a, b, c) {
            k.bindBufferBase(a, b, p.Kh[c])
        },
        nc: function(a, b, c, d, e) {
            k.bindBufferRange(a, b, p.Kh[c], d, e)
        },
        T: function(a, b) {
            k.bindFramebuffer(a, p.si[b])
        },
        S: function(a, b) {
            k.bindRenderbuffer(a, p.fi[b])
        },
        ob: function(a, b) {
            k.bindSampler(a, p.mh[b])
        },
        R: function(a, b) {
            k.bindTexture(a, p.Sh[b])
        },
        gb: function(a, b) {
            k.bindTransformFeedback(a, p.Gi[b])
        },
        vc: function(a) {
            k.bindVertexArray(p.xh[a])
        },
        da: function(a) {
            k.bindVertexArray(p.xh[a])
        },
        Q: function(a, b, c, d) {
            k.blendColor(a, b, c, d)
        },
        Lf: function(a) {
            k.blendEquation(a)
        },
        Kf: function(a, b) {
            k.blendEquationSeparate(a, b)
        },
        Jf: function(a, b) {
            k.blendFunc(a, b)
        },
        If: function(a, b, c, d) {
            k.blendFuncSeparate(a, b, c, d)
        },
        yc: function(a, b, c, d, e, f, h, n, q, u) {
            k.blitFramebuffer(a, b, c, d, e, f, h, n, q, u)
        },
        Hf: function(a, b, c, d) {
            c && b ? k.bufferData(a, O, d, c, b) : k.bufferData(a, b, d)
        },
        Gf: function(a, b, c, d) {
            c && k.bufferSubData(a, b, O, d, c)
        },
        Ff: function(a) {
            return k.checkFramebufferStatus(a)
        },
        Ef: function(a) {
            k.clear(a)
        },
        Pb: function(a, b, c, d) {
            k.clearBufferfi(a, b, c, d)
        },
        Qb: function(a, b, c) {
            k.clearBufferfv(a, b, K, c >> 2)
        },
        Sb: function(a, b, c) {
            k.clearBufferiv(a, b, m, c >> 2)
        },
        Rb: function(a, b, c) {
            k.clearBufferuiv(a, b, D, c >> 2)
        },
        Df: function(a, b, c, d) {
            k.clearColor(a, b, c, d)
        },
        Cf: function(a) {
            k.clearDepth(a)
        },
        Af: function(a) {
            k.clearStencil(a)
        },
        yb: function(a, b, c, d) {
            return k.clientWaitSync(p.Jh[a], b, (c >>> 0) + 4294967296 * d)
        },
        zf: function(a, b, c, d) {
            k.colorMask(!!a, !!b, !!c, !!d)
        },
        yf: function(a) {
            k.compileShader(p.$g[a])
        },
        xf: function(a, b, c, d, e, f, h, n) {
            k.ph || !h ? k.compressedTexImage2D(a, b, c, d, e, f, h, n) : k.compressedTexImage2D(a, b, c, d, e, f, O, n, h)
        },
        Qc: function(a, b, c, d, e, f, h, n, q) {
            k.ph ? k.compressedTexImage3D(a, b, c, d, e, f, h, n, q) : k.compressedTexImage3D(a, b, c, d, e, f, h, O, q, n)
        },
        wf: function(a, b, c, d, e, f, h, n, q) {
            k.ph || !n ? k.compressedTexSubImage2D(a, b, c, d, e, f, h, n, q) : k.compressedTexSubImage2D(a, b, c, d, e, f, h, O, q, n)
        },
        Pc: function(a, b, c, d, e, f, h, n, q, u, v) {
            k.ph ? k.compressedTexSubImage3D(a, b, c, d, e, f, h, n, q, u, v) : k.compressedTexSubImage3D(a, b, c, d, e, f, h, n, q, O, v, u)
        },
        Nb: function(a, b, c, d, e) {
            k.copyBufferSubData(a, b, c, d, e)
        },
        vf: function(a, b, c, d, e, f, h, n) {
            k.copyTexImage2D(a, b, c, d, e, f, h, n)
        },
        uf: function(a, b, c, d, e, f, h, n) {
            k.copyTexSubImage2D(a, b, c, d, e, f, h, n)
        },
        Rc: function(a, b, c, d, e, f, h, n, q) {
            k.copyTexSubImage3D(a, b, c, d, e, f, h, n, q)
        },
        tf: function() {
            var a = p.Xh(p.Og)
              , b = k.createProgram();
            b.name = a;
            b.Xi = b.Vi = b.Wi = 0;
            b.Zj = 1;
            p.Og[a] = b;
            return a
        },
        sf: function(a) {
            var b = p.Xh(p.$g);
            p.$g[b] = k.createShader(a);
            return b
        },
        rf: function(a) {
            k.cullFace(a)
        },
        pf: function(a, b) {
            for (var c = 0; c < a; c++) {
                var d = m[b + 4 * c >> 2]
                  , e = p.Kh[d];
                e && (k.deleteBuffer(e),
                e.name = 0,
                p.Kh[d] = null,
                d == k.qj && (k.qj = 0),
                d == k.ph && (k.ph = 0))
            }
        },
        of: function(a, b) {
            for (var c = 0; c < a; ++c) {
                var d = m[b + 4 * c >> 2]
                  , e = p.si[d];
                e && (k.deleteFramebuffer(e),
                e.name = 0,
                p.si[d] = null)
            }
        },
        nf: function(a) {
            if (a) {
                var b = p.Og[a];
                b ? (k.deleteProgram(b),
                b.name = 0,
                p.Og[a] = null) : p.Ig(1281)
            }
        },
        Mc: function(a, b) {
            for (var c = 0; c < a; c++) {
                var d = m[b + 4 * c >> 2]
                  , e = p.Ug[d];
                e && (k.deleteQuery(e),
                p.Ug[d] = null)
            }
        },
        oa: function(a, b) {
            for (var c = 0; c < a; c++) {
                var d = m[b + 4 * c >> 2]
                  , e = p.Ug[d];
                e && (k.dh.deleteQueryEXT(e),
                p.Ug[d] = null)
            }
        },
        mf: function(a, b) {
            for (var c = 0; c < a; c++) {
                var d = m[b + 4 * c >> 2]
                  , e = p.fi[d];
                e && (k.deleteRenderbuffer(e),
                e.name = 0,
                p.fi[d] = null)
            }
        },
        rb: function(a, b) {
            for (var c = 0; c < a; c++) {
                var d = m[b + 4 * c >> 2]
                  , e = p.mh[d];
                e && (k.deleteSampler(e),
                e.name = 0,
                p.mh[d] = null)
            }
        },
        lf: function(a) {
            if (a) {
                var b = p.$g[a];
                b ? (k.deleteShader(b),
                p.$g[a] = null) : p.Ig(1281)
            }
        },
        zb: function(a) {
            if (a) {
                var b = p.Jh[a];
                b ? (k.deleteSync(b),
                b.name = 0,
                p.Jh[a] = null) : p.Ig(1281)
            }
        },
        kf: function(a, b) {
            for (var c = 0; c < a; c++) {
                var d = m[b + 4 * c >> 2]
                  , e = p.Sh[d];
                e && (k.deleteTexture(e),
                e.name = 0,
                p.Sh[d] = null)
            }
        },
        fb: function(a, b) {
            for (var c = 0; c < a; c++) {
                var d = m[b + 4 * c >> 2]
                  , e = p.Gi[d];
                e && (k.deleteTransformFeedback(e),
                e.name = 0,
                p.Gi[d] = null)
            }
        },
        uc: function(a, b) {
            for (var c = 0; c < a; c++) {
                var d = m[b + 4 * c >> 2];
                k.deleteVertexArray(p.xh[d]);
                p.xh[d] = null
            }
        },
        ca: function(a, b) {
            for (var c = 0; c < a; c++) {
                var d = m[b + 4 * c >> 2];
                k.deleteVertexArray(p.xh[d]);
                p.xh[d] = null
            }
        },
        jf: function(a) {
            k.depthFunc(a)
        },
        hf: function(a) {
            k.depthMask(!!a)
        },
        gf: function(a, b) {
            k.depthRange(a, b)
        },
        ff: function(a, b) {
            k.detachShader(p.Og[a], p.$g[b])
        },
        df: function(a) {
            k.disable(a)
        },
        cf: function(a) {
            k.disableVertexAttribArray(a)
        },
        bf: function(a, b, c) {
            k.drawArrays(a, b, c)
        },
        Eb: function(a, b, c, d) {
            k.drawArraysInstanced(a, b, c, d)
        },
        _: function(a, b, c, d) {
            k.drawArraysInstanced(a, b, c, d)
        },
        $c: function(a, b, c, d) {
            k.drawArraysInstanced(a, b, c, d)
        },
        ad: function(a, b, c, d) {
            k.drawArraysInstanced(a, b, c, d)
        },
        Ra: function(a, b, c, d) {
            k.drawArraysInstanced(a, b, c, d)
        },
        Gc: function(a, b) {
            for (var c = Da[a], d = 0; d < a; d++)
                c[d] = m[b + 4 * d >> 2];
            k.drawBuffers(c)
        },
        Wc: function(a, b) {
            for (var c = Da[a], d = 0; d < a; d++)
                c[d] = m[b + 4 * d >> 2];
            k.drawBuffers(c)
        },
        $: function(a, b) {
            for (var c = Da[a], d = 0; d < a; d++)
                c[d] = m[b + 4 * d >> 2];
            k.drawBuffers(c)
        },
        af: function(a, b, c, d) {
            k.drawElements(a, b, c, d)
        },
        Db: function(a, b, c, d, e) {
            k.drawElementsInstanced(a, b, c, d, e)
        },
        Z: function(a, b, c, d, e) {
            k.drawElementsInstanced(a, b, c, d, e)
        },
        Xc: function(a, b, c, d, e) {
            k.drawElementsInstanced(a, b, c, d, e)
        },
        Zc: function(a, b, c, d, e) {
            k.drawElementsInstanced(a, b, c, d, e)
        },
        _c: function(a, b, c, d, e) {
            k.drawElementsInstanced(a, b, c, d, e)
        },
        Uc: function(a, b, c, d, e, f) {
            k.drawElements(a, d, e, f)
        },
        $e: function(a) {
            k.enable(a)
        },
        _e: function(a) {
            k.enableVertexAttribArray(a)
        },
        Jc: function(a) {
            k.endQuery(a)
        },
        la: function(a) {
            k.dh.endQueryEXT(a)
        },
        oc: function() {
            k.endTransformFeedback()
        },
        Cb: function(a, b) {
            return (a = k.fenceSync(a, b)) ? (b = p.Xh(p.Jh),
            a.name = b,
            p.Jh[b] = a,
            b) : 0
        },
        Ze: function() {
            k.finish()
        },
        Ye: function() {
            k.flush()
        },
        Xe: function(a, b, c, d) {
            k.framebufferRenderbuffer(a, b, c, p.fi[d])
        },
        We: function(a, b, c, d, e) {
            k.framebufferTexture2D(a, b, c, p.Sh[d], e)
        },
        wc: function(a, b, c, d, e) {
            k.framebufferTextureLayer(a, b, p.Sh[c], d, e)
        },
        Ue: function(a) {
            k.frontFace(a)
        },
        Te: function(a, b) {
            oa(a, b, "createBuffer", p.Kh)
        },
        Re: function(a, b) {
            oa(a, b, "createFramebuffer", p.si)
        },
        Oc: function(a, b) {
            oa(a, b, "createQuery", p.Ug)
        },
        pa: function(a, b) {
            for (var c = 0; c < a; c++) {
                var d = k.dh.createQueryEXT();
                if (!d) {
                    for (p.Ig(1282); c < a; )
                        m[b + 4 * c++ >> 2] = 0;
                    break
                }
                var e = p.Xh(p.Ug);
                d.name = e;
                p.Ug[e] = d;
                m[b + 4 * c >> 2] = e
            }
        },
        Qe: function(a, b) {
            oa(a, b, "createRenderbuffer", p.fi)
        },
        sb: function(a, b) {
            oa(a, b, "createSampler", p.mh)
        },
        Pe: function(a, b) {
            oa(a, b, "createTexture", p.Sh)
        },
        db: function(a, b) {
            oa(a, b, "createTransformFeedback", p.Gi)
        },
        tc: function(a, b) {
            oa(a, b, "createVertexArray", p.xh)
        },
        ba: function(a, b) {
            oa(a, b, "createVertexArray", p.xh)
        },
        Se: function(a) {
            k.generateMipmap(a)
        },
        Oe: function(a, b, c, d, e, f, h) {
            Oc("getActiveAttrib", a, b, c, d, e, f, h)
        },
        Ne: function(a, b, c, d, e, f, h) {
            Oc("getActiveUniform", a, b, c, d, e, f, h)
        },
        Gb: function(a, b, c, d, e) {
            a = p.Og[a];
            if (a = k.getActiveUniformBlockName(a, b))
                e && 0 < c ? (c = Q(a, e, c),
                d && (m[d >> 2] = c)) : d && (m[d >> 2] = 0)
        },
        Hb: function(a, b, c, d) {
            if (d)
                if (a = p.Og[a],
                35393 == c)
                    c = k.getActiveUniformBlockName(a, b),
                    m[d >> 2] = c.length + 1;
                else {
                    if (a = k.getActiveUniformBlockParameter(a, b, c),
                    null !== a)
                        if (35395 == c)
                            for (c = 0; c < a.length; c++)
                                m[d + 4 * c >> 2] = a[c];
                        else
                            m[d >> 2] = a
                }
            else
                p.Ig(1281)
        },
        Jb: function(a, b, c, d, e) {
            if (e)
                if (0 < b && 0 == c)
                    p.Ig(1281);
                else {
                    a = p.Og[a];
                    for (var f = [], h = 0; h < b; h++)
                        f.push(m[c + 4 * h >> 2]);
                    if (a = k.getActiveUniforms(a, f, d))
                        for (b = a.length,
                        h = 0; h < b; h++)
                            m[e + 4 * h >> 2] = a[h]
                }
            else
                p.Ig(1281)
        },
        Me: function(a, b, c, d) {
            a = k.getAttachedShaders(p.Og[a]);
            var e = a.length;
            e > b && (e = b);
            m[c >> 2] = e;
            for (b = 0; b < e; ++b)
                m[d + 4 * b >> 2] = p.$g.indexOf(a[b])
        },
        Le: function(a, b) {
            return k.getAttribLocation(p.Og[a], x(b))
        },
        Ke: function(a, b) {
            db(a, b, 4)
        },
        tb: function(a, b, c) {
            c ? Ma(c, k.getBufferParameter(a, b)) : p.Ig(1281)
        },
        Je: function(a, b, c) {
            c ? m[c >> 2] = k.getBufferParameter(a, b) : p.Ig(1281)
        },
        Ie: function() {
            var a = k.getError() || p.Hj;
            p.Hj = 0;
            return a
        },
        He: function(a, b) {
            db(a, b, 2)
        },
        ac: function(a, b) {
            return k.getFragDataLocation(p.Og[a], x(b))
        },
        Ge: function(a, b, c, d) {
            a = k.getFramebufferAttachmentParameter(a, b, c);
            if (a instanceof WebGLRenderbuffer || a instanceof WebGLTexture)
                a = a.name | 0;
            m[d >> 2] = a
        },
        ub: function(a, b, c) {
            Pc(a, b, c, 1)
        },
        wb: function(a, b) {
            db(a, b, 1)
        },
        qc: function(a, b, c) {
            Pc(a, b, c, 0)
        },
        Fe: function(a, b) {
            db(a, b, 0)
        },
        Ta: function(a, b, c, d, e) {
            if (0 > d)
                p.Ig(1281);
            else if (e) {
                if (a = k.getInternalformatParameter(a, b, c),
                null !== a)
                    for (b = 0; b < a.length && b < d; ++b)
                        m[e + 4 * b >> 2] = a[b]
            } else
                p.Ig(1281)
        },
        $a: function() {
            p.Ig(1282)
        },
        De: function(a, b, c, d) {
            a = k.getProgramInfoLog(p.Og[a]);
            null === a && (a = "(unknown error)");
            b = 0 < b && d ? Q(a, d, b) : 0;
            c && (m[c >> 2] = b)
        },
        Ee: function(a, b, c) {
            if (c)
                if (a >= p.counter)
                    p.Ig(1281);
                else if (a = p.Og[a],
                35716 == b)
                    a = k.getProgramInfoLog(a),
                    null === a && (a = "(unknown error)"),
                    m[c >> 2] = a.length + 1;
                else if (35719 == b) {
                    if (!a.Xi)
                        for (b = 0; b < k.getProgramParameter(a, 35718); ++b)
                            a.Xi = Math.max(a.Xi, k.getActiveUniform(a, b).name.length + 1);
                    m[c >> 2] = a.Xi
                } else if (35722 == b) {
                    if (!a.Vi)
                        for (b = 0; b < k.getProgramParameter(a, 35721); ++b)
                            a.Vi = Math.max(a.Vi, k.getActiveAttrib(a, b).name.length + 1);
                    m[c >> 2] = a.Vi
                } else if (35381 == b) {
                    if (!a.Wi)
                        for (b = 0; b < k.getProgramParameter(a, 35382); ++b)
                            a.Wi = Math.max(a.Wi, k.getActiveUniformBlockName(a, b).length + 1);
                    m[c >> 2] = a.Wi
                } else
                    m[c >> 2] = k.getProgramParameter(a, b);
            else
                p.Ig(1281)
        },
        fa: function(a, b, c) {
            c ? (a = p.Ug[a],
            b = 2 > p.Wg.version ? k.dh.getQueryObjectEXT(a, b) : k.getQueryParameter(a, b),
            Ma(c, "boolean" == typeof b ? b ? 1 : 0 : b)) : p.Ig(1281)
        },
        ha: function(a, b, c) {
            c ? (a = k.dh.getQueryObjectEXT(p.Ug[a], b),
            m[c >> 2] = "boolean" == typeof a ? a ? 1 : 0 : a) : p.Ig(1281)
        },
        ea: function(a, b, c) {
            c ? (a = p.Ug[a],
            b = 2 > p.Wg.version ? k.dh.getQueryObjectEXT(a, b) : k.getQueryParameter(a, b),
            Ma(c, "boolean" == typeof b ? b ? 1 : 0 : b)) : p.Ig(1281)
        },
        Hc: function(a, b, c) {
            c ? (a = k.getQueryParameter(p.Ug[a], b),
            m[c >> 2] = "boolean" == typeof a ? a ? 1 : 0 : a) : p.Ig(1281)
        },
        ga: function(a, b, c) {
            c ? (a = k.dh.getQueryObjectEXT(p.Ug[a], b),
            m[c >> 2] = "boolean" == typeof a ? a ? 1 : 0 : a) : p.Ig(1281)
        },
        Ic: function(a, b, c) {
            c ? m[c >> 2] = k.getQuery(a, b) : p.Ig(1281)
        },
        ja: function(a, b, c) {
            c ? m[c >> 2] = k.dh.getQueryEXT(a, b) : p.Ig(1281)
        },
        Ce: function(a, b, c) {
            c ? m[c >> 2] = k.getRenderbufferParameter(a, b) : p.Ig(1281)
        },
        ib: function(a, b, c) {
            c ? K[c >> 2] = k.getSamplerParameter(p.mh[a], b) : p.Ig(1281)
        },
        jb: function(a, b, c) {
            c ? m[c >> 2] = k.getSamplerParameter(p.mh[a], b) : p.Ig(1281)
        },
        Ae: function(a, b, c, d) {
            a = k.getShaderInfoLog(p.$g[a]);
            null === a && (a = "(unknown error)");
            b = 0 < b && d ? Q(a, d, b) : 0;
            c && (m[c >> 2] = b)
        },
        ze: function(a, b, c, d) {
            a = k.getShaderPrecisionFormat(a, b);
            m[c >> 2] = a.rangeMin;
            m[c + 4 >> 2] = a.rangeMax;
            m[d >> 2] = a.precision
        },
        ye: function(a, b, c, d) {
            if (a = k.getShaderSource(p.$g[a]))
                b = 0 < b && d ? Q(a, d, b) : 0,
                c && (m[c >> 2] = b)
        },
        Be: function(a, b, c) {
            c ? 35716 == b ? (a = k.getShaderInfoLog(p.$g[a]),
            null === a && (a = "(unknown error)"),
            m[c >> 2] = a ? a.length + 1 : 0) : 35720 == b ? (a = k.getShaderSource(p.$g[a]),
            m[c >> 2] = a ? a.length + 1 : 0) : m[c >> 2] = k.getShaderParameter(p.$g[a], b) : p.Ig(1281)
        },
        xe: function(a) {
            var b = p.hi[a];
            if (!b) {
                switch (a) {
                case 7939:
                    b = k.getSupportedExtensions() || [];
                    b = b.concat(b.map(function(d) {
                        return "GL_" + d
                    }));
                    b = Na(b.join(" "));
                    break;
                case 7936:
                case 7937:
                case 37445:
                case 37446:
                    (b = k.getParameter(a)) || p.Ig(1280);
                    b = b && Na(b);
                    break;
                case 7938:
                    b = Na("OpenGL ES 3.0 (" + k.getParameter(7938) + ")");
                    break;
                case 35724:
                    b = k.getParameter(35724);
                    var c = b.match(/^WebGL GLSL ES ([0-9]\.[0-9][0-9]?)(?:$| .*)/);
                    null !== c && (3 == c[1].length && (c[1] += "0"),
                    b = "OpenGL ES GLSL ES " + c[1] + " (" + b + ")");
                    b = Na(b);
                    break;
                default:
                    p.Ig(1280)
                }
                p.hi[a] = b
            }
            return b
        },
        Ob: function(a, b) {
            if (2 > p.Wg.version)
                return p.Ig(1282),
                0;
            var c = p.Uk[a];
            if (c)
                return 0 > b || b >= c.length ? (p.Ig(1281),
                0) : c[b];
            switch (a) {
            case 7939:
                return c = k.getSupportedExtensions() || [],
                c = c.concat(c.map(function(d) {
                    return "GL_" + d
                })),
                c = c.map(function(d) {
                    return Na(d)
                }),
                c = p.Uk[a] = c,
                0 > b || b >= c.length ? (p.Ig(1281),
                0) : c[b];
            default:
                return p.Ig(1280),
                0
            }
        },
        vb: function(a, b, c, d, e) {
            0 > c ? p.Ig(1281) : e ? (a = k.getSyncParameter(p.Jh[a], b),
            null !== a && (m[e >> 2] = a,
            d && (m[d >> 2] = 1))) : p.Ig(1281)
        },
        we: function(a, b, c) {
            c ? K[c >> 2] = k.getTexParameter(a, b) : p.Ig(1281)
        },
        ve: function(a, b, c) {
            c ? m[c >> 2] = k.getTexParameter(a, b) : p.Ig(1281)
        },
        kc: function(a, b, c, d, e, f, h) {
            a = p.Og[a];
            if (a = k.getTransformFeedbackVarying(a, b))
                h && 0 < c ? (c = Q(a.name, h, c),
                d && (m[d >> 2] = c)) : d && (m[d >> 2] = 0),
                e && (m[e >> 2] = a.size),
                f && (m[f >> 2] = a.type)
        },
        Ib: function(a, b) {
            return k.getUniformBlockIndex(p.Og[a], x(b))
        },
        Kb: function(a, b, c, d) {
            if (d)
                if (0 < b && (0 == c || 0 == d))
                    p.Ig(1281);
                else {
                    a = p.Og[a];
                    for (var e = [], f = 0; f < b; f++)
                        e.push(x(m[c + 4 * f >> 2]));
                    if (a = k.getUniformIndices(a, e))
                        for (b = a.length,
                        f = 0; f < b; f++)
                            m[d + 4 * f >> 2] = a[f]
                }
            else
                p.Ig(1281)
        },
        se: function(a, b) {
            b = x(b);
            if (a = p.Og[a]) {
                Rc(a);
                var c = a.Hi
                  , d = 0
                  , e = b
                  , f = Qc(b);
                0 < f && (d = parseInt(b.slice(f + 1)) >>> 0,
                e = b.slice(0, f));
                if ((e = a.al[e]) && d < e[0] && (d += e[1],
                c[d] = c[d] || k.getUniformLocation(a, b)))
                    return d
            } else
                p.Ig(1281);
            return -1
        },
        ue: function(a, b, c) {
            Gb(a, b, c, 2)
        },
        te: function(a, b, c) {
            Gb(a, b, c, 0)
        },
        bc: function(a, b, c) {
            Gb(a, b, c, 0)
        },
        ic: function(a, b, c) {
            eb(a, b, c, 0)
        },
        hc: function(a, b, c) {
            eb(a, b, c, 0)
        },
        oe: function(a, b, c) {
            c ? m[c >> 2] = k.getVertexAttribOffset(a, b) : p.Ig(1281)
        },
        re: function(a, b, c) {
            eb(a, b, c, 2)
        },
        pe: function(a, b, c) {
            eb(a, b, c, 5)
        },
        ne: function(a, b) {
            k.hint(a, b)
        },
        Ya: function(a, b, c) {
            for (var d = Da[b], e = 0; e < b; e++)
                d[e] = m[c + 4 * e >> 2];
            k.invalidateFramebuffer(a, d)
        },
        Xa: function(a, b, c, d, e, f, h) {
            for (var n = Da[b], q = 0; q < b; q++)
                n[q] = m[c + 4 * q >> 2];
            k.invalidateSubFramebuffer(a, n, d, e, f, h)
        },
        me: function(a) {
            return (a = p.Kh[a]) ? k.isBuffer(a) : 0
        },
        le: function(a) {
            return k.isEnabled(a)
        },
        ke: function(a) {
            return (a = p.si[a]) ? k.isFramebuffer(a) : 0
        },
        je: function(a) {
            return (a = p.Og[a]) ? k.isProgram(a) : 0
        },
        Lc: function(a) {
            return (a = p.Ug[a]) ? k.isQuery(a) : 0
        },
        na: function(a) {
            return (a = p.Ug[a]) ? k.dh.isQueryEXT(a) : 0
        },
        ie: function(a) {
            return (a = p.fi[a]) ? k.isRenderbuffer(a) : 0
        },
        qb: function(a) {
            return (a = p.mh[a]) ? k.isSampler(a) : 0
        },
        he: function(a) {
            return (a = p.$g[a]) ? k.isShader(a) : 0
        },
        Bb: function(a) {
            return k.isSync(p.Jh[a])
        },
        ge: function(a) {
            return (a = p.Sh[a]) ? k.isTexture(a) : 0
        },
        cb: function(a) {
            return k.isTransformFeedback(p.Gi[a])
        },
        sc: function(a) {
            return (a = p.xh[a]) ? k.isVertexArray(a) : 0
        },
        aa: function(a) {
            return (a = p.xh[a]) ? k.isVertexArray(a) : 0
        },
        ee: function(a) {
            k.lineWidth(a)
        },
        de: function(a) {
            a = p.Og[a];
            k.linkProgram(a);
            a.Hi = 0;
            a.al = {}
        },
        bb: function() {
            k.pauseTransformFeedback()
        },
        ce: function(a, b) {
            3317 == a && (p.Fm = b);
            k.pixelStorei(a, b)
        },
        be: function(a, b) {
            k.polygonOffset(a, b)
        },
        _a: function() {
            p.Ig(1280)
        },
        Za: function() {
            p.Ig(1280)
        },
        ka: function(a, b) {
            k.dh.queryCounterEXT(p.Ug[a], b)
        },
        Vc: function(a) {
            k.readBuffer(a)
        },
        ae: function(a, b, c, d, e, f, h) {
            if (k.qj)
                k.readPixels(a, b, c, d, e, f, h);
            else {
                var n = Oa(f);
                k.readPixels(a, b, c, d, e, f, n, h >> Pa(n))
            }
        },
        $d: function() {},
        _d: function(a, b, c, d) {
            k.renderbufferStorage(a, b, c, d)
        },
        xc: function(a, b, c, d, e) {
            k.renderbufferStorageMultisample(a, b, c, d, e)
        },
        ab: function() {
            k.resumeTransformFeedback()
        },
        Zd: function(a, b) {
            k.sampleCoverage(a, !!b)
        },
        lb: function(a, b, c) {
            k.samplerParameterf(p.mh[a], b, c)
        },
        kb: function(a, b, c) {
            k.samplerParameterf(p.mh[a], b, K[c >> 2])
        },
        nb: function(a, b, c) {
            k.samplerParameteri(p.mh[a], b, c)
        },
        mb: function(a, b, c) {
            k.samplerParameteri(p.mh[a], b, m[c >> 2])
        },
        Yd: function(a, b, c, d) {
            k.scissor(a, b, c, d)
        },
        Xd: function() {
            p.Ig(1280)
        },
        Vd: function(a, b, c, d) {
            b = p.Ml(a, b, c, d);
            k.shaderSource(p.$g[a], b)
        },
        Ud: function(a, b, c) {
            k.stencilFunc(a, b, c)
        },
        Td: function(a, b, c, d) {
            k.stencilFuncSeparate(a, b, c, d)
        },
        Sd: function(a) {
            k.stencilMask(a)
        },
        Rd: function(a, b) {
            k.stencilMaskSeparate(a, b)
        },
        Qd: function(a, b, c) {
            k.stencilOp(a, b, c)
        },
        Pd: function(a, b, c, d) {
            k.stencilOpSeparate(a, b, c, d)
        },
        Od: function(a, b, c, d, e, f, h, n, q) {
            if (k.ph)
                k.texImage2D(a, b, c, d, e, f, h, n, q);
            else if (q) {
                var u = Oa(n);
                k.texImage2D(a, b, c, d, e, f, h, n, u, q >> Pa(u))
            } else
                k.texImage2D(a, b, c, d, e, f, h, n, null)
        },
        Tc: function(a, b, c, d, e, f, h, n, q, u) {
            if (k.ph)
                k.texImage3D(a, b, c, d, e, f, h, n, q, u);
            else if (u) {
                var v = Oa(q);
                k.texImage3D(a, b, c, d, e, f, h, n, q, v, u >> Pa(v))
            } else
                k.texImage3D(a, b, c, d, e, f, h, n, q, null)
        },
        Nd: function(a, b, c) {
            k.texParameterf(a, b, c)
        },
        Md: function(a, b, c) {
            k.texParameterf(a, b, K[c >> 2])
        },
        Kd: function(a, b, c) {
            k.texParameteri(a, b, c)
        },
        Jd: function(a, b, c) {
            k.texParameteri(a, b, m[c >> 2])
        },
        Wa: function(a, b, c, d, e) {
            k.texStorage2D(a, b, c, d, e)
        },
        Ua: function(a, b, c, d, e, f) {
            k.texStorage3D(a, b, c, d, e, f)
        },
        Id: function(a, b, c, d, e, f, h, n, q) {
            if (k.ph)
                k.texSubImage2D(a, b, c, d, e, f, h, n, q);
            else if (q) {
                var u = Oa(n);
                k.texSubImage2D(a, b, c, d, e, f, h, n, u, q >> Pa(u))
            } else
                k.texSubImage2D(a, b, c, d, e, f, h, n, null)
        },
        Sc: function(a, b, c, d, e, f, h, n, q, u, v) {
            if (k.ph)
                k.texSubImage3D(a, b, c, d, e, f, h, n, q, u, v);
            else if (v) {
                var A = Oa(u);
                k.texSubImage3D(a, b, c, d, e, f, h, n, q, u, A, v >> Pa(A))
            } else
                k.texSubImage3D(a, b, c, d, e, f, h, n, q, u, null)
        },
        lc: function(a, b, c, d) {
            a = p.Og[a];
            for (var e = [], f = 0; f < b; f++)
                e.push(x(m[c + 4 * f >> 2]));
            k.transformFeedbackVaryings(a, e, d)
        },
        Hd: function(a, b) {
            k.uniform1f(M(a), b)
        },
        Gd: function(a, b, c) {
            b && k.uniform1fv(M(a), K, c >> 2, b)
        },
        Fd: function(a, b) {
            k.uniform1i(M(a), b)
        },
        Ed: function(a, b, c) {
            b && k.uniform1iv(M(a), m, c >> 2, b)
        },
        $b: function(a, b) {
            k.uniform1ui(M(a), b)
        },
        Wb: function(a, b, c) {
            b && k.uniform1uiv(M(a), D, c >> 2, b)
        },
        Dd: function(a, b, c) {
            k.uniform2f(M(a), b, c)
        },
        Cd: function(a, b, c) {
            b && k.uniform2fv(M(a), K, c >> 2, 2 * b)
        },
        Bd: function(a, b, c) {
            k.uniform2i(M(a), b, c)
        },
        Ad: function(a, b, c) {
            b && k.uniform2iv(M(a), m, c >> 2, 2 * b)
        },
        _b: function(a, b, c) {
            k.uniform2ui(M(a), b, c)
        },
        Vb: function(a, b, c) {
            b && k.uniform2uiv(M(a), D, c >> 2, 2 * b)
        },
        zd: function(a, b, c, d) {
            k.uniform3f(M(a), b, c, d)
        },
        yd: function(a, b, c) {
            b && k.uniform3fv(M(a), K, c >> 2, 3 * b)
        },
        xd: function(a, b, c, d) {
            k.uniform3i(M(a), b, c, d)
        },
        wd: function(a, b, c) {
            b && k.uniform3iv(M(a), m, c >> 2, 3 * b)
        },
        Zb: function(a, b, c, d) {
            k.uniform3ui(M(a), b, c, d)
        },
        Ub: function(a, b, c) {
            b && k.uniform3uiv(M(a), D, c >> 2, 3 * b)
        },
        vd: function(a, b, c, d, e) {
            k.uniform4f(M(a), b, c, d, e)
        },
        ud: function(a, b, c) {
            b && k.uniform4fv(M(a), K, c >> 2, 4 * b)
        },
        td: function(a, b, c, d, e) {
            k.uniform4i(M(a), b, c, d, e)
        },
        sd: function(a, b, c) {
            b && k.uniform4iv(M(a), m, c >> 2, 4 * b)
        },
        Yb: function(a, b, c, d, e) {
            k.uniform4ui(M(a), b, c, d, e)
        },
        Tb: function(a, b, c) {
            b && k.uniform4uiv(M(a), D, c >> 2, 4 * b)
        },
        Fb: function(a, b, c) {
            a = p.Og[a];
            k.uniformBlockBinding(a, b, c)
        },
        rd: function(a, b, c, d) {
            b && k.uniformMatrix2fv(M(a), !!c, K, d >> 2, 4 * b)
        },
        Fc: function(a, b, c, d) {
            b && k.uniformMatrix2x3fv(M(a), !!c, K, d >> 2, 6 * b)
        },
        Dc: function(a, b, c, d) {
            b && k.uniformMatrix2x4fv(M(a), !!c, K, d >> 2, 8 * b)
        },
        qd: function(a, b, c, d) {
            b && k.uniformMatrix3fv(M(a), !!c, K, d >> 2, 9 * b)
        },
        Ec: function(a, b, c, d) {
            b && k.uniformMatrix3x2fv(M(a), !!c, K, d >> 2, 6 * b)
        },
        Ac: function(a, b, c, d) {
            b && k.uniformMatrix3x4fv(M(a), !!c, K, d >> 2, 12 * b)
        },
        pd: function(a, b, c, d) {
            b && k.uniformMatrix4fv(M(a), !!c, K, d >> 2, 16 * b)
        },
        Bc: function(a, b, c, d) {
            b && k.uniformMatrix4x2fv(M(a), !!c, K, d >> 2, 8 * b)
        },
        zc: function(a, b, c, d) {
            b && k.uniformMatrix4x3fv(M(a), !!c, K, d >> 2, 12 * b)
        },
        od: function(a) {
            a = p.Og[a];
            k.useProgram(a);
            k.tl = a
        },
        nd: function(a) {
            k.validateProgram(p.Og[a])
        },
        md: function(a, b) {
            k.vertexAttrib1f(a, b)
        },
        ld: function(a, b) {
            k.vertexAttrib1f(a, K[b >> 2])
        },
        kd: function(a, b, c) {
            k.vertexAttrib2f(a, b, c)
        },
        jd: function(a, b) {
            k.vertexAttrib2f(a, K[b >> 2], K[b + 4 >> 2])
        },
        id: function(a, b, c, d) {
            k.vertexAttrib3f(a, b, c, d)
        },
        hd: function(a, b) {
            k.vertexAttrib3f(a, K[b >> 2], K[b + 4 >> 2], K[b + 8 >> 2])
        },
        gd: function(a, b, c, d, e) {
            k.vertexAttrib4f(a, b, c, d, e)
        },
        fd: function(a, b) {
            k.vertexAttrib4f(a, K[b >> 2], K[b + 4 >> 2], K[b + 8 >> 2], K[b + 12 >> 2])
        },
        hb: function(a, b) {
            k.vertexAttribDivisor(a, b)
        },
        Y: function(a, b) {
            k.vertexAttribDivisor(a, b)
        },
        bd: function(a, b) {
            k.vertexAttribDivisor(a, b)
        },
        cd: function(a, b) {
            k.vertexAttribDivisor(a, b)
        },
        Sa: function(a, b) {
            k.vertexAttribDivisor(a, b)
        },
        fc: function(a, b, c, d, e) {
            k.vertexAttribI4i(a, b, c, d, e)
        },
        dc: function(a, b) {
            k.vertexAttribI4i(a, m[b >> 2], m[b + 4 >> 2], m[b + 8 >> 2], m[b + 12 >> 2])
        },
        ec: function(a, b, c, d, e) {
            k.vertexAttribI4ui(a, b, c, d, e)
        },
        cc: function(a, b) {
            k.vertexAttribI4ui(a, D[b >> 2], D[b + 4 >> 2], D[b + 8 >> 2], D[b + 12 >> 2])
        },
        jc: function(a, b, c, d, e) {
            k.vertexAttribIPointer(a, b, c, d, e)
        },
        ed: function(a, b, c, d, e, f) {
            k.vertexAttribPointer(a, b, c, !!d, e, f)
        },
        dd: function(a, b, c, d) {
            k.viewport(a, b, c, d)
        },
        xb: function(a, b, c, d) {
            k.waitSync(p.Jh[a], b, (c >>> 0) + 4294967296 * d)
        },
        n: function() {
            return 0
        },
        ra: function() {
            return !0
        },
        Pa: function(a, b, c) {
            O.copyWithin(a, b, b + c)
        },
        ta: function(a, b, c) {
            return Nh(a, {
                Uj: m[c >> 2],
                nj: m[c + 4 >> 2],
                Hl: m[c + 8 >> 2],
                zl: b,
                Li: m[c + 12 >> 2],
                fk: m[c + 16 >> 2]
            })
        },
        K: function(a, b) {
            a = ea(a);
            return a ? a.requestPointerLock || a.aj ? w.mj() ? Fb(a) : b ? (w.nk(Fb, 2, [a]),
            1) : -2 : -1 : -4
        },
        l: function() {
            ia("OOM")
        },
        ef: function() {},
        qe: function() {
            return (w.Ti = navigator.getGamepads ? navigator.getGamepads() : navigator.webkitGetGamepads ? navigator.webkitGetGamepads() : null) ? 0 : -1
        },
        q: function(a, b, c) {
            if ("undefined" == typeof onbeforeunload)
                return -1;
            if (1 !== c)
                return -5;
            Oh(2, a, !0, b, 28, "beforeunload");
            return 0
        },
        C: function(a, b, c, d, e) {
            Sc(a, b, c, d, 12, "blur", e);
            return 0
        },
        g: Lc,
        k: function(a, b, c) {
            a = ea(a);
            if (!a)
                return -4;
            a.style.width = b + "px";
            a.style.height = c + "px";
            return 0
        },
        D: function(a, b, c, d, e) {
            Sc(a, b, c, d, 13, "focus", e);
            return 0
        },
        t: function(a, b, c, d, e) {
            if (!w.fullscreenEnabled())
                return -1;
            a = ea(a);
            if (!a)
                return -4;
            Tc(a, b, c, d, 19, "fullscreenchange", e);
            Tc(a, b, c, d, 19, "webkitfullscreenchange", e);
            return 0
        },
        j: function(a, b, c, d) {
            if (!navigator.getGamepads && !navigator.webkitGetGamepads)
                return -1;
            Uc(2, a, b, c, 26, "gamepadconnected", d);
            return 0
        },
        i: function(a, b, c, d) {
            if (!navigator.getGamepads && !navigator.webkitGetGamepads)
                return -1;
            Uc(2, a, b, c, 27, "gamepaddisconnected", d);
            return 0
        },
        w: function(a, b, c, d, e) {
            Hb(a, b, c, d, 2, "keydown", e);
            return 0
        },
        u: function(a, b, c, d, e) {
            Hb(a, b, c, d, 1, "keypress", e);
            return 0
        },
        v: function(a, b, c, d, e) {
            Hb(a, b, c, d, 3, "keyup", e);
            return 0
        },
        qf: function(a, b, c) {
            a = X(a);
            Fc(a, b, c)
        },
        I: function(a, b, c, d, e) {
            Qa(a, b, c, d, 5, "mousedown", e);
            return 0
        },
        G: function(a, b, c, d, e) {
            Qa(a, b, c, d, 33, "mouseenter", e);
            return 0
        },
        F: function(a, b, c, d, e) {
            Qa(a, b, c, d, 34, "mouseleave", e);
            return 0
        },
        J: function(a, b, c, d, e) {
            Qa(a, b, c, d, 8, "mousemove", e);
            return 0
        },
        H: function(a, b, c, d, e) {
            Qa(a, b, c, d, 6, "mouseup", e);
            return 0
        },
        x: function(a, b, c, d, e) {
            if (!document || !document.body || !(document.body.requestPointerLock || document.body.on || document.body.Kn || document.body.aj))
                return -1;
            a = ea(a);
            if (!a)
                return -4;
            fb(a, b, c, d, 20, "pointerlockchange", e);
            fb(a, b, c, d, 20, "mozpointerlockchange", e);
            fb(a, b, c, d, 20, "webkitpointerlockchange", e);
            fb(a, b, c, d, 20, "mspointerlockchange", e);
            return 0
        },
        s: function(a, b, c, d, e) {
            Ph(a, b, c, d, 10, "resize", e);
            return 0
        },
        y: function(a, b, c, d, e) {
            gb(a, b, c, d, 25, "touchcancel", e);
            return 0
        },
        A: function(a, b, c, d, e) {
            gb(a, b, c, d, 23, "touchend", e);
            return 0
        },
        z: function(a, b, c, d, e) {
            gb(a, b, c, d, 24, "touchmove", e);
            return 0
        },
        B: function(a, b, c, d, e) {
            gb(a, b, c, d, 22, "touchstart", e);
            return 0
        },
        r: function(a, b, c, d) {
            Qh(ab[1], a, b, c, 21, "visibilitychange", d);
            return 0
        },
        E: function(a, b, c, d, e) {
            a = ea(a);
            return "undefined" != typeof a.onwheel ? (Rh(a, b, c, d, 9, "wheel", e),
            0) : -1
        },
        ua: function(a) {
            Yh(x(a))
        },
        qa: function(a, b, c, d, e) {
            function f(U) {
                H ? U() : $a(U)
            }
            var h = a + 112
              , n = x(h)
              , q = D[h + 36 >> 2]
              , u = D[h + 40 >> 2]
              , v = D[h + 44 >> 2]
              , A = D[h + 48 >> 2]
              , C = D[h + 52 >> 2]
              , r = !!(C & 4)
              , E = !!(C & 32)
              , L = !!(C & 16)
              , H = !!(C & 64)
              , G = U => {
                f( () => {
                    q ? X(q)(U) : b && b(U)
                }
                )
            }
              , ca = U => {
                f( () => {
                    v ? X(v)(U) : d && d(U)
                }
                )
            }
              , B = U => {
                f( () => {
                    u ? X(u)(U) : c && c(U)
                }
                )
            }
              , P = U => {
                f( () => {
                    A ? X(A)(U) : e && e(U)
                }
                )
            }
            ;
            C = U => {
                Ib(U, G, B, ca, P)
            }
            ;
            var V = (U, nb) => {
                Wc(S.pi, U, nb.response, ta => {
                    f( () => {
                        q ? X(q)(ta) : b && b(ta)
                    }
                    )
                }
                , ta => {
                    f( () => {
                        q ? X(q)(ta) : b && b(ta)
                    }
                    )
                }
                )
            }
              , fa = U => {
                Ib(U, V, B, ca, P)
            }
            ;
            if ("EM_IDB_STORE" === n)
                n = D[h + 84 >> 2],
                Wc(S.pi, a, O.slice(n, n + D[h + 88 >> 2]), G, B);
            else if ("EM_IDB_DELETE" === n)
                Th(S.pi, a, G, B);
            else if (L) {
                if (E)
                    return 0;
                Ib(a, r ? V : G, B, ca, P)
            } else
                Sh(S.pi, a, G, E ? B : r ? fa : C);
            return a
        },
        Mb: function(a, b) {
            b >>= 2;
            b = {
                alpha: !!m[b + 0],
                depth: !!m[b + 1],
                stencil: !!m[b + 2],
                antialias: !!m[b + 3],
                premultipliedAlpha: !!m[b + 4],
                preserveDrawingBuffer: !!m[b + 5],
                powerPreference: $h[m[b + 6]],
                failIfMajorPerformanceCaveat: !!m[b + 7],
                Jj: m[b + 8],
                am: m[b + 9],
                qk: m[b + 10],
                El: m[b + 11],
                vn: m[b + 12],
                zn: m[b + 13]
            };
            a = ea(a);
            return !a || b.El ? 0 : p.oi(a, b)
        },
        Ld: function(a) {
            a >>= 2;
            for (var b = 0; 14 > b; ++b)
                m[a + b] = 0;
            m[a + 0] = m[a + 1] = m[a + 3] = m[a + 4] = m[a + 8] = m[a + 10] = 1
        },
        za: function(a) {
            return p.wi(a) ? 0 : -5
        },
        Ha: function(a, b) {
            var c = 0;
            Ra().forEach(function(d, e) {
                var f = b + c;
                e = D[a + 4 * e >> 2] = f;
                for (f = 0; f < d.length; ++f)
                    W[e++ >> 0] = d.charCodeAt(f);
                W[e >> 0] = 0;
                c += d.length + 1
            });
            return 0
        },
        Ia: function(a, b) {
            var c = Ra();
            D[a >> 2] = c.length;
            var d = 0;
            c.forEach(function(e) {
                d += e.length + 1
            });
            D[b >> 2] = d;
            return 0
        },
        Bf: Ec,
        M: function(a) {
            try {
                var b = ba.Zh(a);
                g.close(b);
                return 0
            } catch (c) {
                if ("undefined" == typeof g || !(c instanceof g.Hg))
                    throw c;
                return c.qh
            }
        },
        Ka: function(a, b, c, d) {
            try {
                a: {
                    var e = ba.Zh(a);
                    a = b;
                    for (var f = b = 0; f < c; f++) {
                        var h = D[a >> 2]
                          , n = D[a + 4 >> 2];
                        a += 8;
                        var q = g.read(e, W, h, n, void 0);
                        if (0 > q) {
                            var u = -1;
                            break a
                        }
                        b += q;
                        if (q < n)
                            break
                    }
                    u = b
                }
                m[d >> 2] = u;
                return 0
            } catch (v) {
                if ("undefined" == typeof g || !(v instanceof g.Hg))
                    throw v;
                return v.qh
            }
        },
        Da: function(a, b, c, d, e) {
            try {
                b = c + 2097152 >>> 0 < 4194305 - !!b ? (b >>> 0) + 4294967296 * c : NaN;
                if (isNaN(b))
                    return 61;
                var f = ba.Zh(a);
                g.th(f, b, d);
                Y = [f.position >>> 0, (I = f.position,
                1 <= +Math.abs(I) ? 0 < I ? (Math.min(+Math.floor(I / 4294967296), 4294967295) | 0) >>> 0 : ~~+Math.ceil((I - +(~~I >>> 0)) / 4294967296) >>> 0 : 0)];
                m[e >> 2] = Y[0];
                m[e + 4 >> 2] = Y[1];
                f.Aj && 0 === b && 0 === d && (f.Aj = null);
                return 0
            } catch (h) {
                if ("undefined" == typeof g || !(h instanceof g.Hg))
                    throw h;
                return h.qh
            }
        },
        Ja: function(a, b, c, d) {
            try {
                a: {
                    var e = ba.Zh(a);
                    a = b;
                    for (var f = b = 0; f < c; f++) {
                        var h = D[a >> 2]
                          , n = D[a + 4 >> 2];
                        a += 8;
                        var q = g.write(e, W, h, n, void 0);
                        if (0 > q) {
                            var u = -1;
                            break a
                        }
                        b += q
                    }
                    u = b
                }
                D[d >> 2] = u;
                return 0
            } catch (v) {
                if ("undefined" == typeof g || !(v instanceof g.Hg))
                    throw v;
                return v.qh
            }
        },
        Fa: hb,
        Mf: function(a) {
            k.clear(a)
        },
        va: function(a, b, c, d) {
            k.clearColor(a, b, c, d)
        },
        ia: function(a) {
            k.clearDepth(a)
        },
        p: function(a) {
            k.clearStencil(a)
        },
        o: function(a) {
            k.depthMask(!!a)
        },
        wa: function(a, b, c, d) {
            k.viewport(a, b, c, d)
        },
        Qa: Dc,
        L: function() {},
        Ga: function(a, b, c, d) {
            return Uh(a, b, c, d)
        }
    };
    (function() {
        function a(e) {
            l.asm = e.exports;
            qd = l.asm.Nf;
            rd = e = qd.buffer;
            l.HEAP8 = W = new Int8Array(e);
            l.HEAP16 = Ba = new Int16Array(e);
            l.HEAP32 = m = new Int32Array(e);
            l.HEAPU8 = O = new Uint8Array(e);
            l.HEAPU16 = T = new Uint16Array(e);
            l.HEAPU32 = D = new Uint32Array(e);
            l.HEAPF32 = K = new Float32Array(e);
            l.HEAPF64 = ja = new Float64Array(e);
            zc = l.asm.xg;
            $c.unshift(l.asm.Of);
            za("wasm-instantiate")
        }
        function b(e) {
            a(e.instance)
        }
        function c(e) {
            return Gh().then(function(f) {
                return WebAssembly.instantiate(f, d)
            }).then(function(f) {
                return f
            }).then(e, function(f) {
                ha("failed to asynchronously prepare wasm: " + f);
                ia(f)
            })
        }
        var d = {
            a: ai
        };
        Wa("wasm-instantiate");
        if (l.instantiateWasm)
            try {
                return l.instantiateWasm(d, a)
            } catch (e) {
                return ha("Module.instantiateWasm callback failed with error: " + e),
                !1
            }
        (function() {
            return Ia || "function" != typeof WebAssembly.instantiateStreaming || sc(ma) || "function" != typeof fetch ? c(b) : fetch(ma, {
                credentials: "same-origin"
            }).then(function(e) {
                return WebAssembly.instantiateStreaming(e, d).then(b, function(f) {
                    ha("wasm streaming compile failed: " + f);
                    ha("falling back to ArrayBuffer instantiation");
                    return c(b)
                })
            })
        }
        )();
        return {}
    }
    )();
    l.___wasm_call_ctors = function() {
        return (l.___wasm_call_ctors = l.asm.Of).apply(null, arguments)
    }
    ;
    var pa = l._free = function() {
        return (pa = l._free = l.asm.Pf).apply(null, arguments)
    }
      , aa = l._malloc = function() {
        return (aa = l._malloc = l.asm.Qf).apply(null, arguments)
    }
      , Pb = l._cp6_auth_create_done = function() {
        return (Pb = l._cp6_auth_create_done = l.asm.Rf).apply(null, arguments)
    }
      , Qb = l._cp6_auth_get_done = function() {
        return (Qb = l._cp6_auth_get_done = l.asm.Sf).apply(null, arguments)
    }
      , ud = l._xsolla_close_iframe = function() {
        return (ud = l._xsolla_close_iframe = l.asm.Tf).apply(null, arguments)
    }
    ;
    l._webRTCProxyOpen = function() {
        return (l._webRTCProxyOpen = l.asm.Uf).apply(null, arguments)
    }
    ;
    l._webRTCProxyMessage = function() {
        return (l._webRTCProxyMessage = l.asm.Vf).apply(null, arguments)
    }
    ;
    var nd = l._webRTCProxyClosed = function() {
        return (nd = l._webRTCProxyClosed = l.asm.Wf).apply(null, arguments)
    }
    ;
    l._aip_complete = function() {
        return (l._aip_complete = l.asm.Xf).apply(null, arguments)
    }
    ;
    var jd = l._cp6_mouse_wheel = function() {
        return (jd = l._cp6_mouse_wheel = l.asm.Yf).apply(null, arguments)
    }
      , Nb = l._cp6_window_blur = function() {
        return (Nb = l._cp6_window_blur = l.asm.Zf).apply(null, arguments)
    }
      , Rb = l._le_check = function() {
        return (Rb = l._le_check = l.asm._f).apply(null, arguments)
    }
    ;
    l._Util_GenerateMobImage = function() {
        return (l._Util_GenerateMobImage = l.asm.$f).apply(null, arguments)
    }
    ;
    l._Util_GeneratePetalImage = function() {
        return (l._Util_GeneratePetalImage = l.asm.ag).apply(null, arguments)
    }
    ;
    l._Util_GetMobs = function() {
        return (l._Util_GetMobs = l.asm.bg).apply(null, arguments)
    }
    ;
    l._Util_GetPetals = function() {
        return (l._Util_GetPetals = l.asm.cg).apply(null, arguments)
    }
    ;
    l._Util_GetTalents = function() {
        return (l._Util_GetTalents = l.asm.dg).apply(null, arguments)
    }
    ;
    l._Util_CalculateDropChance = function() {
        return (l._Util_CalculateDropChance = l.asm.eg).apply(null, arguments)
    }
    ;
    l._Util_GetAssemblerMatrix = function() {
        return (l._Util_GetAssemblerMatrix = l.asm.fg).apply(null, arguments)
    }
    ;
    var fd = l._cp6_browser_quit_confirmation = function() {
        return (fd = l._cp6_browser_quit_confirmation = l.asm.gg).apply(null, arguments)
    }
    ;
    l._cp6_location_hash_changed = function() {
        return (l._cp6_location_hash_changed = l.asm.hg).apply(null, arguments)
    }
    ;
    l._emscripten_sleep = function() {
        return (l._emscripten_sleep = l.asm.ig).apply(null, arguments)
    }
    ;
    var oc = l._cp6_image_loaded = function() {
        return (oc = l._cp6_image_loaded = l.asm.jg).apply(null, arguments)
    }
      , Ta = l._cp6_force_jsinterface_flush = function() {
        return (Ta = l._cp6_force_jsinterface_flush = l.asm.kg).apply(null, arguments)
    }
      , Sa = l._cp6_check_ws = function() {
        return (Sa = l._cp6_check_ws = l.asm.lg).apply(null, arguments)
    }
      , sd = l._cp6_timeout_fire = function() {
        return (sd = l._cp6_timeout_fire = l.asm.mg).apply(null, arguments)
    }
      , td = l._cp6_text_input_focus = function() {
        return (td = l._cp6_text_input_focus = l.asm.ng).apply(null, arguments)
    }
      , ed = l._cp6_on_paste = function() {
        return (ed = l._cp6_on_paste = l.asm.og).apply(null, arguments)
    }
      , gd = l._cp6_on_copy = function() {
        return (gd = l._cp6_on_copy = l.asm.pg).apply(null, arguments)
    }
      , hd = l._cp6_on_cut = function() {
        return (hd = l._cp6_on_cut = l.asm.qg).apply(null, arguments)
    }
    ;
    l._main = function() {
        return (l._main = l.asm.rg).apply(null, arguments)
    }
    ;
    var Wb = l._cp6_canvas_context_lost = function() {
        return (Wb = l._cp6_canvas_context_lost = l.asm.sg).apply(null, arguments)
    }
      , Xb = l._cp6_canvas_context_restored = function() {
        return (Xb = l._cp6_canvas_context_restored = l.asm.tg).apply(null, arguments)
    }
      , md = l._cp6_simulate_context_loss = function() {
        return (md = l._cp6_simulate_context_loss = l.asm.ug).apply(null, arguments)
    }
      , kd = l._cp6_force_disconnect = function() {
        return (kd = l._cp6_force_disconnect = l.asm.vg).apply(null, arguments)
    }
      , ld = l._cp6_force_server_id = function() {
        return (ld = l._cp6_force_server_id = l.asm.wg).apply(null, arguments)
    }
      , xc = l.stackSave = function() {
        return (xc = l.stackSave = l.asm.yg).apply(null, arguments)
    }
      , yc = l.stackRestore = function() {
        return (yc = l.stackRestore = l.asm.zg).apply(null, arguments)
    }
      , Ca = l.stackAlloc = function() {
        return (Ca = l.stackAlloc = l.asm.Ag).apply(null, arguments)
    }
    ;
    l.dynCall_jiji = function() {
        return (l.dynCall_jiji = l.asm.Bg).apply(null, arguments)
    }
    ;
    l.dynCall_ji = function() {
        return (l.dynCall_ji = l.asm.Cg).apply(null, arguments)
    }
    ;
    l.dynCall_viijii = function() {
        return (l.dynCall_viijii = l.asm.Dg).apply(null, arguments)
    }
    ;
    l.dynCall_iiiiij = function() {
        return (l.dynCall_iiiiij = l.asm.Eg).apply(null, arguments)
    }
    ;
    l.dynCall_iiiiijj = function() {
        return (l.dynCall_iiiiijj = l.asm.Fg).apply(null, arguments)
    }
    ;
    l.dynCall_iiiiiijj = function() {
        return (l.dynCall_iiiiiijj = l.asm.Gg).apply(null, arguments)
    }
    ;
    var jb;
    Ha = function b() {
        jb || Zc();
        jb || (Ha = b)
    }
    ;
    if (l.preInit)
        for ("function" == typeof l.preInit && (l.preInit = [l.preInit]); 0 < l.preInit.length; )
            l.preInit.pop()();
    var ad = !0;
    l.noInitialRun && (ad = !1);
    Zc()
}
)();
