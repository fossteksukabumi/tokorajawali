import logo from './assets/logo.webp'
import heroTodo from './assets/hero-todo.webp'
import paket from './assets/paket.webp'
import notebookOpen from './assets/notebook-open.webp'
import pensOnNotebook from './assets/pens-on-notebook.webp'
import imgsatu from './assets/pulpendannotebook.jpeg'
import imgdua from './assets/pulpen.jpeg'
import imgtiga from './assets/PulpenGel.jpeg'
import imgempat from './assets/pulpennotebook.jpeg'

const WA_NUMBER = '6285724162119'
const WA_DISPLAY = '0857 2416 2119'
const RELEASE_TEXT = 'Tunggu tanggal rilisnya.'
const MAPS_URL =
  'https://maps.app.goo.gl/zH5BynAGCjKP31YJ9'

const waLink = (message) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`

const WA_ASK = waLink(
  'Halo Rajawali ATK, saya ingin tahu kapan Paket Tulis Rapi rilis.',
)

const usecases = [
  { name: 'Sekolah', text: 'Catatan pelajaran yang mudah dibaca ulang.' },
  { name: 'Kerja', text: 'Daftar tugas dan hasil rapat tertulis rapi.' },
  { name: 'Catatan harian', text: 'Teman menulis yang enak dibawa ke mana saja.' },
  { name: 'Hadiah', text: 'Satu paket siap diberikan, tanpa perlu dipilih lagi.' },
]

function Ruler({ className = '' }) {
  return <div className={`ruler ${className}`} aria-hidden="true" />
}

function Header() {
  return (
    <header className="topbar">
      <a className="brand" href="#atas" aria-label="Rajawali ATK, ke bagian atas">
        <img src={logo} alt="" width="48" height="48" />
        <span>Rajawali ATK</span>
      </a>
      <a className="btn btn-small" href={WA_ASK} target="_blank" rel="noreferrer">
        Hubungi via WhatsApp
      </a>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="atas">
      <Header />
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="stamp">Coming soon</p>
          <h1>
            Paket
            <br />
            Tulis Rapi
          </h1>
          <p className="lead">
            Notebook kulit premium dan pulpen gel Castello JX Hi-Tech 0.4.
            Sesuatu yang besar akan segera hadir di Boyolali.
          </p>
          <div className="actions">
            <a className="btn" href={WA_ASK} target="_blank" rel="noreferrer">
              Tanya jadwal rilis
            </a>
            <a className="btn btn-ghost" href="#isi-paket">
              Lihat isi paket
            </a>
          </div>
        </div>
        <figure className="hero-photo">
          <img
            src={heroTodo}
            alt="Notebook kulit cokelat terbuka dengan daftar tugas, ditulis memakai tiga pulpen Castello JX Hi-Tech"
            width="1000"
            height="1325"
          />
        </figure>
      </div>
      <Ruler className="ruler-hero" />
    </section>
  )
}

function Package() {
  return (
    <section className="section" id="isi-paket">
      <div className="wrap">
        <h2>Isi Paket Tulis Rapi</h2>
        <p className="section-lead">
          Dua barang yang dipilih untuk saling melengkapi: tempat menulis yang
          rapi dan pulpen yang membuat tulisan ikut rapi.
        </p>

        <img
          className="wide-photo"
          src={paket}
          alt="Notebook kulit cokelat di samping boks pulpen Castello dan empat pulpen hitam"
          width="1400"
          height="933"
          loading="lazy"
        />

        <div className="items">
          <article className="item">
            <h3>Notebook kulit premium</h3>
            <p>
              Sampul kulit premium dengan jahitan rapi, nyaman dipegang dan
              pantas dibawa ke kelas, kantor, maupun rapat.
            </p>
          </article>
          <article className="item">
            <h3>Castello JX Hi-Tech 0.4</h3>
            <ul>
              <li>Pulpen gel 0.4 extra fine</li>
              <li>Tulisan halus dan pekat</li>
              <li>Cepat kering</li>
            </ul>
            <p className="note">
              Hasil tulisan rapi, seperti diprint.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}

function Usecases() {
  return (
    <section className="section section-paper" aria-labelledby="cocok-untuk">
      <div className="wrap narrow">
        <h2 id="cocok-untuk">Cocok untuk siapa saja yang menulis</h2>
        <ul className="ruled">
          {usecases.map((u) => (
            <li key={u.name}>
              <h3>{u.name}</h3>
              <p>{u.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Gallery() {
  return (
    <section className="section" aria-labelledby="galeri">
      <div className="wrap">
        <h2 id="galeri">Produk Kami</h2>
        <div className="gallery">
          <img
            src={notebookOpen}
            alt="Notebook kulit terbuka dengan tulisan Rajawali ATK dan pulpen Castello di atas halaman"
            width="1000"
            height="1325"
            loading="lazy"
          />
          <img
            src={pensOnNotebook}
            alt="Dua pulpen hitam Castello di atas sampul notebook kulit"
            width="1000"
            height="1325"
            loading="lazy"
          />
          <img
            src={imgsatu}
            alt="Pulpen dan Notebook"
            width="1000"
            height="1325"
            loading="lazy"
          />
          <img
            src={imgdua}
            alt="Pulpen"
            width="1000"
            height="1325"
            loading="lazy"
          />
           <img
            src={imgtiga}
            alt="Pulpen Gel Promo"
            width="1000"
            height="1325"
            loading="lazy"
          />
          <img
            src={imgempat}
            alt="Pulpen dan Notebook"
            width="1000"
            height="1325"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}

function Cta() {
  return (
    <section className="cta">
      <div className="wrap narrow">
        <h2>Stok awal terbatas.</h2>
        <p>
          {RELEASE_TEXT} Jangan sampai kehabisan, hubungi kami untuk tahu lebih
          awal.
        </p>
        <a className="btn btn-light" href={WA_ASK} target="_blank" rel="noreferrer">
          Hubungi via WhatsApp
        </a>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="section" id="kontak" aria-labelledby="judul-kontak">
      <div className="wrap contact">
        <div>
          <h2 id="judul-kontak">Rajawali ATK - Boyolali</h2>
          <p className="section-lead">Toko ATK Rajawali</p>
        </div>
        <dl>
          <div>
            <dt>Alamat</dt>
            <dd>
              Randusari, Teras
              <br />
              Samping UPTD BLK Boyolali
              <br />
              <a href={MAPS_URL} target="_blank" rel="noreferrer">
                Lihat di peta
              </a>
            </dd>
          </div>
          <div>
            <dt>WhatsApp</dt>
            <dd>
              <a href={waLink('Halo Rajawali ATK, saya ingin bertanya.')} target="_blank" rel="noreferrer">
                {WA_DISPLAY}
              </a>
            </dd>
          </div>
          <div>
            <dt>Instagram</dt>
            <dd>
              <a href="https://instagram.com/rajawaliatk71" target="_blank" rel="noreferrer">
                @rajawaliatk71
              </a>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <Ruler className="ruler-footer" />
      <div className="wrap footer-inner">
        <p>#ComingSoon #RajawaliATK #PaketTulisRapi #ATKBoyolali</p>
        <p>Rajawali ATK, Boyolali</p>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <main>
        <Hero />
        <Package />
        <Usecases />
        <Gallery />
        <Cta />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
