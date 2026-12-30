
import { useEffect } from "react";
import { Link } from "react-router-dom";

const tools = [
  {
    category: "AI Research & Content",
    items: [
      ["AnswerThis", "Research topics, find information and prepare content.", "https://answerthis.io/?ref=gurru91"],
      ["YILA AI", "AI ఆధారిత research మరియు document analysis.", "https://yila.ai"],
      ["Consensus", "Research papers ఆధారంగా సమాచారం తెలుసుకోవడం.", "https://get.consensus.app/gurru"],
      ["SciSpace", "Research papers అర్థం చేసుకోవడం, summarize చేయడం.", "https://scispace.com/?via=jun1pervaiz"],
    ],
  },
  {
  category: "SEO & Website Audit",
  items: [
    ["ChatSEO", "SEO research, keyword ideas, website optimization.", "https://chatseo.app/"],
    ["SEO Audit – GitHub", "Website SEO issues గుర్తించడానికి audit project.", "https://github.com/southwellmedia/seo-audit"],
    ["Backlink Submission Assistant", "Backlink submission పనులను నిర్వహించడానికి ఉపయోగపడే web tool.", "https://mnbwebtools.com/tool/backlink-submission-assistant/bulk"],
  ],
},
{
  category: "AI Career & Job Search",
  items: [
    ["LoopCV", "Job search మరియు job application ప్రక్రియను నిర్వహించడంలో సహాయపడే platform.", "https://www.loopcv.pro/"],
  ],
},
{
  category: "AI Career & Job Search",
  items: [
    ["LoopCV", "Job search మరియు job application ప్రక్రియను నిర్వహించడంలో సహాయపడే platform.", "https://www.loopcv.pro/"],
  ],
},
  {
    category: "AI Documents & Publishing",
    items: [
      ["Adobe Acrobat AI", "PDF documents చదవడం, summarize చేయడం.", "https://adobe.ly/AdobeAcrobatYTQ4"],
      ["FlippingBook", "Digital brochures, catalogues తయారు చేయడం.", "https://flippingbook.com/account/online"],
      ["Flipsnack", "Interactive digital magazines మరియు catalogues.", "https://www.flipsnack.com/"],
    ],
  },
  {
    category: "AI Video & Creative",
    items: [
      ["Golpo AI", "AI సహాయంతో explainer videos తయారు చేయడం.", "https://video.golpoai.com/"],
      ["Dressly AI", "Fashion styling మరియు virtual try-on features.", "https://dressly.world/"],
      ["Onlyo", "AI tool features తెలుసుకొని అవసరానికి అనుగుణంగా ఉపయోగించండి.", "https://onlyo.co/4aQXPZb"],
    ],
  },
];

const socialPlatforms = [
  ["Instagram", "Reels, Stories, Posts ద్వారా customers చేరుకోవడం.", "https://instagram.com/"],
  ["Facebook", "Business pages, communities, advertisements.", "https://facebook.com/"],
  ["YouTube", "Videos, Shorts, tutorials ద్వారా audience పెంచుకోవడం.", "https://youtube.com/"],
  ["LinkedIn", "Professional branding మరియు B2B marketing.", "https://linkedin.com/"],
  ["Pinterest", "Images, product ideas మరియు visual discovery.", "https://pinterest.com/"],
  ["WhatsApp Business", "Customer enquiries, communication, updates.", "https://business.whatsapp.com/"],
];

function DigitalMarketing() {
  useEffect(() => {
    document.title =
      "Digital Marketing Course with SEO & AI Tools | Vinay Tech";

    let meta = document.querySelector('meta[name="description"]');

    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }

    meta.content =
      "డిజిటల్ మార్కెటింగ్, SEO, Social Media Marketing, Google Ads మరియు AI Tools నేర్చుకోండి. Hyderabad, Mahabubnagar మరియు Chennai విద్యార్థుల కోసం కోర్సు వివరాలు.";

    return () => {};
  }, []);

  return (
    <main className="dm-page">
      <style>{`
        .dm-page {
          color: #202b3c;
          font-family: Arial, "Noto Sans Telugu", sans-serif;
          line-height: 1.8;
        }
        .dm-hero {
          padding: 65px 20px;
          background: linear-gradient(120deg, #eaf2ff, #fff8eb);
        }
        .dm-container {
          max-width: 1150px;
          margin: auto;
        }
        .dm-hero h1 {
          color: #123b70;
          font-size: clamp(30px, 5vw, 46px);
          line-height: 1.3;
          margin: 10px 0 20px;
        }
        .dm-hero p {
          max-width: 800px;
          font-size: 17px;
          color: #536277;
        }
        .dm-tag {
          display: inline-block;
          background: #dceaff;
          color: #0756a5;
          border-radius: 30px;
          padding: 5px 14px;
          font-size: 13px;
          font-weight: bold;
        }
        .dm-btn {
          display: inline-block;
          margin: 12px 8px 0 0;
          padding: 12px 22px;
          border-radius: 8px;
          background: #0756a5;
          color: white;
          text-decoration: none;
          font-weight: bold;
        }
        .dm-btn.secondary { background: #16804b; }
        .dm-section {
          max-width: 1150px;
          margin: auto;
          padding: 48px 20px;
        }
        .dm-section h2 {
          color: #123b70;
          font-size: clamp(24px, 4vw, 32px);
          margin: 0 0 12px;
        }
        .dm-intro {
          color: #586579;
          max-width: 850px;
          margin-bottom: 25px;
        }
        .dm-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
          gap: 18px;
        }
        .dm-card {
          padding: 22px;
          background: white;
          border: 1px solid #e3eaf2;
          border-radius: 13px;
          box-shadow: 0 4px 14px rgba(0,0,0,.045);
        }
        .dm-card h3 {
          color: #164b83;
          margin: 0 0 10px;
        }
        .dm-card p { color: #586579; margin: 0; }
        .dm-card a {
          display: inline-block;
          margin-top: 12px;
          color: #0756a5;
          font-weight: bold;
          text-decoration: none;
        }
        .dm-highlight {
          background: #f2f7ff;
          border-left: 4px solid #0756a5;
          padding: 20px;
          border-radius: 8px;
          margin-top: 22px;
        }
        .dm-band {
          background: #123b70;
          color: white;
          padding: 45px 20px;
          text-align: center;
        }
        .dm-band h2 { color: white; }
        .dm-band p { color: #e3edff; }
        .dm-band .dm-container { max-width: 850px; }
        .dm-tool-group { margin: 30px 0; }
        .dm-tool-group h3 {
          color: #164b83;
          margin-bottom: 15px;
        }
        .dm-step {
          border-left: 3px solid #0b73c9;
          padding: 4px 0 4px 18px;
        }
        .dm-step h3 { margin-bottom: 5px; color: #164b83; }
        .dm-cta {
          background: #fff7e9;
          border: 1px solid #f1dfbd;
          border-radius: 14px;
          padding: 30px;
          text-align: center;
        }
        @media(max-width:600px) {
          .dm-hero { padding: 42px 16px; }
          .dm-section { padding: 35px 16px; }
          .dm-card { padding: 18px; }
        }
      `}</style>

      {/* Hero */}
      <section className="dm-hero">
        <div className="dm-container">
          <span className="dm-tag">DIGITAL MARKETING • SEO • AI</span>
          <h1>Digital Marketing & SEO with AI Tools</h1>
          <h2>డిజిటల్ మార్కెటింగ్ నేర్చుకోండి – మీ వ్యాపారాన్ని ఆన్‌లైన్‌లో పెంచుకోండి!</h2>
          <p>
            Digital Marketing అంటే ఇంటర్నెట్ ద్వారా ఒక వ్యాపారం, ఉత్పత్తి
            లేదా సేవను ప్రజలకు పరిచయం చేయడం. Google, Social Media,
            Websites మరియు AI Tools ఉపయోగించి customers ను చేరుకోవడం,
            website traffic పెంచడం, enquiries మరియు sales పొందడం నేర్చుకోండి.
          </p>
          <p>
            మొదటి స్థాయి నుంచి SEO, Social Media Marketing, Google Ads,
            Content Marketing మరియు AI Tools ను practical examples తో
            అర్థం చేసుకోండి.
          </p>
          <a className="dm-btn" href="#syllabus">కోర్సు వివరాలు చూడండి ↓</a>
          <a className="dm-btn secondary" href="https://vinaytechhouse.com/contact-us/" target="_blank" rel="noreferrer">
            Demo / Enquiry
          </a>
        </div>
      </section>

      {/* Introduction */}
      <section className="dm-section">
        <h2>1. Digital Marketing అంటే ఏమిటి?</h2>
        <p className="dm-intro">
          ఒక ఉదాహరణ: హైదరాబాద్‌లో ఒక Training Institute ఉందనుకుందాం.
          దానికి కొత్త students కావాలి. ఆ institute Google లో కనిపించేలా
          SEO చేయడం, Instagram లో videos పెట్టడం, YouTube లో tutorials
          ప్రచురించడం, Google Ads ద్వారా enquiries పొందడం – ఇవన్నీ
          Digital Marketing లో భాగాలు.
        </p>
        <div className="dm-grid">
          {[
            ["Website Traffic", "Google మరియు ఇతర platforms నుంచి website కు visitors తీసుకురావడం."],
            ["Brand Awareness", "మీ business లేదా brand గురించి ఎక్కువ మందికి తెలియజేయడం."],
            ["Lead Generation", "Interested customers నుంచి calls, forms మరియు enquiries పొందడం."],
            ["Business Growth", "Marketing results విశ్లేషించి business growth కోసం మెరుగుపరచడం."],
          ].map(([title, desc]) => (
            <article className="dm-card" key={title}>
              <h3>{title}</h3><p>{desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* SEO */}
      <section className="dm-section" id="syllabus">
        <h2>2. SEO – Google లో Website కనిపించేలా ఎలా చేయాలి?</h2>
        <p className="dm-intro">
          SEO అంటే Search Engine Optimization. ప్రజలు Google లో search
          చేసినప్పుడు సంబంధిత search results లో మీ website కనిపించే
          అవకాశాలను మెరుగుపరచే ప్రక్రియ.
        </p>
        <div className="dm-grid">
          {[
            ["Keyword Research", "ప్రజలు ఏ పదాలతో search చేస్తున్నారో తెలుసుకొని సరైన keywords ఎంచుకోవడం."],
            ["On-Page SEO", "Title, Meta Description, H1, headings, images, internal links మరియు useful content optimize చేయడం."],
            ["Off-Page SEO", "నమ్మదగిన websites నుంచి relevant backlinks మరియు brand mentions పొందడం."],
            ["Technical SEO", "Website speed, mobile usability, indexing, sitemap మరియు robots.txt తనిఖీ చేయడం."],
            ["Local SEO", "Google Business Profile, local details, reviews మరియు location-based pages optimize చేయడం."],
            ["SEO Audit", "Website లో errors, missing information మరియు ranking improvement opportunities గుర్తించడం."],
          ].map(([title, desc]) => (
            <article className="dm-card" key={title}>
              <h3>{title}</h3><p>{desc}</p>
            </article>
          ))}
        </div>
        <div className="dm-highlight">
          <strong>Practical Example:</strong>
          <p>
            ఒక Hyderabad training institute కోసం “Digital Marketing
            Course in Hyderabad” అనే keyword ను పరిశీలించండి.
            Search intent కు సరిపోయే page create చేసి, ఉపయోగకరమైన
            course details, syllabus, FAQs మరియు contact information
            ఇవ్వాలి. తర్వాత Google Search Console ద్వారా performance
            track చేయాలి.
          </p>
        </div>
      </section>

      {/* Social media */}
      <section className="dm-section">
        <h2>3. Social Media Marketing</h2>
        <p className="dm-intro">
          Social Media ద్వారా customers తో సంబంధం పెంచుకోవడం,
          brand ను పరిచయం చేయడం మరియు enquiries పొందడం నేర్చుకోండి.
        </p>
        <div className="dm-grid">
          {socialPlatforms.map(([name, desc, url]) => (
            <article className="dm-card" key={name}>
              <h3>{name}</h3>
              <p>{desc}</p>
              <a href={url} target="_blank" rel="noreferrer">Open Platform ↗</a>
            </article>
          ))}
        </div>
      </section>

      {/* AI Tools */}
      <section className="dm-section" id="ai-tools">
        <h2>4. Digital Marketing కోసం AI Tools</h2>
        <p className="dm-intro">
          AI Tools మీ research, content preparation, document creation,
          SEO analysis మరియు video production పనులను వేగంగా చేయడంలో
          సహాయపడతాయి. వాటి output ను ఎప్పుడూ పరిశీలించి నిజమైన
          సమాచారం మాత్రమే publish చేయాలి.
        </p>
        {tools.map((group) => (
          <div className="dm-tool-group" key={group.category}>
            <h3>{group.category}</h3>
            <div className="dm-grid">
              {group.items.map(([name, desc, url]) => (
                <article className="dm-card" key={name}>
                  <h3>{name}</h3>
                  <p>{desc}</p>
                  <a href={url} target="_blank" rel="noopener noreferrer">
                    Tool Open చేయండి ↗
                  </a>
                </article>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* Practical projects */}
      <section className="dm-section">
        <h2>5. Practical Projects – చేసి నేర్చుకోండి</h2>
        <div className="dm-grid">
          {[
            ["Local Business SEO", "ఒక local business ఎంచుకొని keyword research, page optimization మరియు local SEO audit చేయండి."],
            ["Social Media Campaign", "ఒక నెల content calendar తయారు చేసి Instagram posts, Reels మరియు YouTube Shorts రూపొందించండి."],
            ["AI Content Project", "AI సహాయంతో article outline తయారు చేసి, facts verify చేసి SEO-friendly content publish చేయండి."],
            ["Website SEO Audit", "Title, meta tags, broken links, sitemap, indexing మరియు mobile usability తనిఖీ చేయండి."],
          ].map(([title, desc]) => (
            <article className="dm-card" key={title}>
              <h3>{title}</h3><p>{desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Career */}
      <section className="dm-band">
        <div className="dm-container">
          <h2>6. Digital Marketing నేర్చుకుంటే ప్రయోజనాలు</h2>
          <p>
            Business promotion, SEO, social media, content creation,
            advertising మరియు AI-assisted workflows పై practical skills
            అభివృద్ధి చేసుకోవచ్చు.
          </p>
          <p>
            Digital Marketing Executive • SEO Analyst • Social Media Manager
            • Content Marketing Executive • Google Ads Specialist • Freelancer
          </p>
        </div>
      </section>

      {/* Locations */}
      <section className="dm-section">
        <h2>7. Hyderabad, Mahabubnagar & Chennai</h2>
        <p className="dm-intro">
          Hyderabad, Ameerpet, Mahabubnagar మరియు Chennai ప్రాంతాల్లో
          Digital Marketing, SEO మరియు AI Tools నేర్చుకోవాలనుకునే
          విద్యార్థులు course details, available batches మరియు training
          విధానం గురించి సంప్రదించవచ్చు.
        </p>
        <div className="dm-highlight">
          <strong>గమనిక:</strong> మీకు అందుబాటులో ఉన్న classroom లేదా
          online training వివరాలను institute వద్ద నిర్ధారించుకోండి.
          Course completion మాత్రమే ఉద్యోగానికి హామీ కాదు;
          practical skills మరియు portfolio ముఖ్యమైనవి.
        </div>
      </section>

      {/* CTA */}
      <section className="dm-section">
        <div className="dm-cta">
          <h2>మీ Digital Marketing Journey ప్రారంభించండి!</h2>
          <p>
            SEO, Social Media Marketing, Google Ads మరియు AI Tools
            గురించి మరిన్ని వివరాల కోసం Vinay Tech ను సంప్రదించండి.
          </p>
          <a className="dm-btn" href="https://vinaytechhouse.com/contact-us/" target="_blank" rel="noreferrer">
            Contact Us →
          </a>
          <p><strong>Learn • Practice • Get Placed!</strong></p>
        </div>
      </section>

      <section className="dm-section">
        <p style={{ textAlign: "center" }}>
          <Link to="/">← KMR CSC Home</Link>
        </p>
      </section>
    </main>
  );
}

export default DigitalMarketing;
