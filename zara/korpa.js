let korpa = [];
let ulogovanKorisnik = null;

function prikaziArtikle(niz) {
    const kontejner = document.getElementById('lista-proizvoda');
    kontejner.innerHTML = '';
    niz.forEach(p => {
        let opcijeBrojeva = p.brojevi.map(b => `<option value="${b}">${b}</option>`).join('');
        kontejner.innerHTML += `
            <div class="col-lg-3 col-md-6 mb-4">
                <div class="card card-zara border-0 h-100">
                    <img src="${p.slika}" class="card-img-top rounded-0" alt="${p.ime}" onclick="uvecajSliku('${p.slika}')">
                    <div class="card-body px-0">
                        <h6 class="fw-bold mb-1 small">${p.ime.toUpperCase()}</h6>
                        <p class="mb-2 small text-muted">${p.cena} RSD</p>
                        <div class="mb-3" style="max-width: 80px;">
                            <label class="very-small fw-bold">VELIČINA</label>
                            <select id="velicina-${p.id}" class="form-select form-select-sm rounded-0 bg-light border-0 shadow-none">
                                ${opcijeBrojeva}
                            </select>
                        </div>
                        <button onclick="dodajUKorpuSaVelicinom(${p.id})" class="btn btn-dark btn-sm w-100 rounded-0 py-2">DODAJ U KORPU</button>
                    </div>
                </div>
            </div>`;
    });
}

function uvecajSliku(url) {
    document.getElementById('imgFullSize').src = url;
    new bootstrap.Modal(document.getElementById('imageModal')).show();
}

function dodajUKorpuSaVelicinom(id) {
    const proizvod = bazaProizvoda.find(p => p.id === id);
    const izabranaVelicina = document.getElementById(`velicina-${id}`).value;
    korpa.push({ ...proizvod, izabranaVelicina });
    azurirajUIKorpe();
    bootstrap.Offcanvas.getOrCreateInstance(document.getElementById('offcanvasKorpa')).show();
}

function azurirajUIKorpe() {
    document.getElementById('brojac-korpa').innerText = korpa.length;
    const sadrzaj = document.getElementById('sadrzaj-korpe');
    const totalElement = document.getElementById('ukupna-cena');
    sadrzaj.innerHTML = korpa.length === 0 ? '<p class="text-center text-muted my-5">KORPA JE PRAZNA</p>' : '';
    let suma = 0;
    korpa.forEach((item, index) => {
        suma += item.cena;
        sadrzaj.innerHTML += `
            <div class="d-flex justify-content-between align-items-center mb-4 border-bottom pb-3">
                <div><span class="d-block small fw-bold">${item.ime.toUpperCase()}</span><span class="very-small text-muted">VELIČINA: ${item.izabranaVelicina}</span><span class="d-block small mt-1">${item.cena} RSD</span></div>
                <button class="btn btn-sm text-danger border-0 p-0" onclick="ukloniIzKorpe(${index})">UKLONI</button>
            </div>`;
    });
    totalElement.innerText = suma;
    if(korpa.length === 0) vratiNaKorpu();
}

function ukloniIzKorpe(index) { korpa.splice(index, 1); azurirajUIKorpe(); }

function prikaziFormu() {
    if (korpa.length === 0) return alert("Korpa je prazna!");
    document.getElementById('sadrzaj-korpe').classList.add('d-none');
    document.getElementById('forma-za-podatke').classList.remove('d-none');
    document.getElementById('btn-nastavi').classList.add('d-none');
    document.getElementById('btn-potvrdi').classList.remove('d-none');
    document.getElementById('btn-nazad').classList.remove('d-none');
}

function vratiNaKorpu() {
    document.getElementById('sadrzaj-korpe').classList.remove('d-none');
    document.getElementById('forma-za-podatke').classList.add('d-none');
    document.getElementById('btn-nastavi').classList.remove('d-none');
    document.getElementById('btn-potvrdi').classList.add('d-none');
    document.getElementById('btn-nazad').classList.add('d-none');
}

function poruci() {
    const ime = document.getElementById('kupac-ime').value;
    const adresa = document.getElementById('kupac-adresa').value;
    const telefon = document.getElementById('kupac-telefon').value;
    if (!ime || !adresa || !telefon) return alert("Popunite podatke!");
    alert(`Porudžbina uspešna za: ${ime}`);
    korpa = [];
    document.querySelectorAll('#forma-za-podatke input').forEach(i => i.value = '');
    azurirajUIKorpe();
    bootstrap.Offcanvas.getInstance(document.getElementById('offcanvasKorpa')).hide();
}

function prijaviKorisnika(event) {
    event.preventDefault();
    ulogovanKorisnik = document.getElementById('loginEmail').value.split('@')[0];
    bootstrap.Modal.getInstance(document.getElementById('modalLogin')).hide();
    azurirajNavigaciju();
}

function odjaviKorisnika() { ulogovanKorisnik = null; azurirajNavigaciju(); }

function azurirajNavigaciju() {
    const auth = document.getElementById('auth-sekcija');
    if (ulogovanKorisnik) {
        auth.innerHTML = `<span class="very-small fw-bold me-2">ĆAO, ${ulogovanKorisnik.toUpperCase()}</span><button class="btn btn-link text-muted very-small p-0 me-3 text-decoration-none" onclick="odjaviKorisnika()">(ODJAVI SE)</button><button class="btn btn-outline-dark" data-bs-toggle="offcanvas" data-bs-target="#offcanvasKorpa">KORPA (<span id="brojac-korpa">${korpa.length}</span>)</button>`;
    } else {
        auth.innerHTML = `<button class="btn btn-link text-dark nav-link me-3 border-0" data-bs-toggle="modal" data-bs-target="#modalLogin">PRIJAVA</button><button class="btn btn-outline-dark" data-bs-toggle="offcanvas" data-bs-target="#offcanvasKorpa">KORPA (<span id="brojac-korpa">${korpa.length}</span>)</button>`;
    }
}

function filtrirajKategoriju(kat) {
    const filtrirano = bazaProizvoda.filter(p => p.kat === kat);
    document.getElementById('naslov-stranice').innerText = kat.toUpperCase();
    prikaziArtikle(filtrirano);
}

function prikaziSve() { document.getElementById('naslov-stranice').innerText = "SVI MODELI"; prikaziArtikle(bazaProizvoda); }
prikaziSve();