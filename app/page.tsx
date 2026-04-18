export default function Page() {
  return (
    <div className="min-h-screen bg-[#faf6ef] text-[#2c1f12] font-sans">

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#faf6ef]/90 backdrop-blur">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="text-xl font-bold tracking-[0.2em]">KOKE</span>
          <nav className="hidden md:flex items-center gap-8 text-sm text-[#8b6f47]">
            <a href="#concept" className="hover:text-[#2c1f12] transition-colors">Concept</a>
            <a href="#menu" className="hover:text-[#2c1f12] transition-colors">Menu</a>
            <a href="#access" className="hover:text-[#2c1f12] transition-colors">Access</a>
          </nav>
          <a href="#access" className="text-sm border border-[#2c1f12] px-5 py-2 rounded-full hover:bg-[#2c1f12] hover:text-[#faf6ef] transition-colors">
            Access
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-24 min-h-screen flex flex-col justify-end pb-16 px-6 bg-[#2c1f12] text-[#faf6ef] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#8b6f47] rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-[#c9a882] rounded-full blur-3xl" />
        </div>
        <div className="max-w-5xl mx-auto relative z-10">
          <p className="text-xs tracking-[0.4em] text-[#c9a882] mb-6 uppercase">Specialty Coffee · Tokyo</p>
          <h1 className="text-6xl md:text-8xl font-bold leading-none tracking-tight mb-8">
            Slow down.<br />
            <span className="text-[#c9a882]">Taste life.</span>
          </h1>
          <p className="text-lg text-[#c9b99a] max-w-md leading-relaxed mb-12">
            世界中の農園から厳選したスペシャルティコーヒー豆を、
            バリスタが一杯ずつ丁寧に抽出。
            日常に、ゆっくりとした時間を。
          </p>
          <a href="#menu" className="inline-flex items-center gap-3 text-sm tracking-widest uppercase border-b border-[#c9a882] pb-1 hover:text-[#c9a882] transition-colors">
            Menu を見る <span>→</span>
          </a>
        </div>
        <div className="absolute bottom-8 right-8 text-xs text-[#8b6f47] tracking-widest rotate-90 origin-bottom-right">
          SCROLL
        </div>
      </section>

      {/* Concept */}
      <section id="concept" className="py-24 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-20 items-center">
          <div className="bg-[#e8ddd0] rounded-3xl aspect-square flex items-center justify-center">
            <div className="text-center">
              <div className="text-8xl mb-4">☕</div>
              <p className="text-sm text-[#8b6f47] tracking-widest">SPECIALTY COFFEE</p>
            </div>
          </div>
          <div>
            <p className="text-xs tracking-[0.3em] text-[#8b6f47] mb-4 uppercase">Our Concept</p>
            <h2 className="text-4xl font-bold leading-snug mb-8">
              一杯に込めた、<br />農園からの物語。
            </h2>
            <p className="text-[#6b4f35] leading-relaxed mb-6">
              KOKEは「苔」のように、静かで確かな存在でありたいという思いから生まれました。
              派手さはないけれど、一口飲めばその品質がわかる。
            </p>
            <p className="text-[#6b4f35] leading-relaxed mb-8">
              エチオピア・コロンビア・グアテマラなど、各産地の農家さんと直接契約。
              フレッシュな豆を毎週仕入れ、その日の状態で焙煎度を微調整しています。
            </p>
            <div className="grid grid-cols-3 gap-4">
              {["Ethiopia", "Colombia", "Guatemala"].map((origin) => (
                <div key={origin} className="text-center bg-[#f0e8dc] rounded-xl p-4">
                  <div className="text-xs text-[#8b6f47] tracking-wider">{origin}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Menu */}
      <section id="menu" className="py-24 px-6 bg-[#f5ede0]">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs tracking-[0.3em] text-[#8b6f47] mb-4 uppercase text-center">Menu</p>
          <h2 className="text-4xl font-bold text-center mb-16">おすすめメニュー</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "シングルオリジン ドリップ",
                price: "¥650",
                desc: "農園・品種を明記した、その日いちばんのコーヒーを。香り・酸味・甘みのバランスをお楽しみください。",
                tag: "Hot / Iced",
              },
              {
                name: "カフェラテ",
                price: "¥720",
                desc: "濃厚なエスプレッソに、マイクロフォームのスチームミルクをていねいに注ぎ込みました。",
                tag: "Hot / Iced",
              },
              {
                name: "コールドブリュー",
                price: "¥780",
                desc: "14時間かけてじっくり抽出。雑味のない、なめらかでクリーンな味わい。夏季限定メニューです。",
                tag: "Iced Only",
              },
            ].map((item) => (
              <div key={item.name} className="bg-[#faf6ef] rounded-2xl p-6">
                <div className="bg-[#e8ddd0] rounded-xl aspect-video flex items-center justify-center mb-5 text-4xl">
                  ☕
                </div>
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-bold text-sm leading-snug flex-1 pr-2">{item.name}</h3>
                  <span className="text-[#8b6f47] font-bold text-sm whitespace-nowrap">{item.price}</span>
                </div>
                <p className="text-xs text-[#6b4f35] leading-relaxed mb-3">{item.desc}</p>
                <span className="text-xs bg-[#e8ddd0] text-[#8b6f47] px-3 py-1 rounded-full">{item.tag}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Access */}
      <section id="access" className="py-24 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-start">
          <div>
            <p className="text-xs tracking-[0.3em] text-[#8b6f47] mb-4 uppercase">Access</p>
            <h2 className="text-4xl font-bold mb-8">お店の場所</h2>
            <dl className="space-y-5 text-sm">
              <div>
                <dt className="text-[#8b6f47] text-xs tracking-wider mb-1">ADDRESS</dt>
                <dd className="text-[#2c1f12]">東京都渋谷区代官山町12-3</dd>
              </div>
              <div>
                <dt className="text-[#8b6f47] text-xs tracking-wider mb-1">HOURS</dt>
                <dd className="text-[#2c1f12]">
                  月〜金　8:00 – 19:00<br />
                  土・日　9:00 – 18:00
                </dd>
              </div>
              <div>
                <dt className="text-[#8b6f47] text-xs tracking-wider mb-1">ACCESS</dt>
                <dd className="text-[#2c1f12]">東急東横線 代官山駅より徒歩3分</dd>
              </div>
              <div>
                <dt className="text-[#8b6f47] text-xs tracking-wider mb-1">CLOSED</dt>
                <dd className="text-[#2c1f12]">不定休（Instagramにてお知らせ）</dd>
              </div>
            </dl>
          </div>
          <div className="bg-[#e8ddd0] rounded-3xl aspect-square flex items-center justify-center">
            <div className="text-center text-[#8b6f47]">
              <div className="text-5xl mb-3">📍</div>
              <p className="text-sm tracking-wider">代官山</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#2c1f12] text-[#8b6f47] py-8 px-6 text-center text-xs">
        <p className="tracking-widest mb-2">KOKE COFFEE</p>
        <p>© 2026 KOKE COFFEE. All rights reserved.</p>
      </footer>
    </div>
  );
}
