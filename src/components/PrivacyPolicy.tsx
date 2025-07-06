// pages/privacy-policy.tsx
// data/privacyContent.ts

 const privacySections = [
    {
      title: "A. General",
      paragraphs: [
        `Based on our business relationship, we receive personal data from you. This data is processed when necessary for providing our services or fulfilling legal obligations. We may also combine it with information obtained from public sources or third parties who lawfully share such data with us.`,
        `We process all personal data in accordance with data protection regulations. The legal basis for processing includes fulfilling contracts or pre-contractual measures under Article 6(1)(b) of GDPR and NDPR, as well as complying with legal requirements under Article 6(1)(c). Where no contractual or legal obligation exists, we may process data based on legitimate interests under Article 6(1)(f), such as fraud prevention, business development, or protecting our legal rights.`,
      ],
    },
    {
      title: "B. Storage of IP addresses",
      paragraphs: [
        `When you visit our website, we automatically store certain information including your IP address, access time, and pages visited on our servers for security purposes and to ensure system stability, retaining this data only as long as necessary for these objectives.`,
      ],
    },
    {
      title: "C. Cookies",
      paragraphs: [
        `Our website uses cookies, which are small text files stored on your device that help analyze website usage; you can disable cookies through your browser settings, though this may limit some website functionality.`,
      ],
    },
  ];
  
export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen text-white !pb-20">
      <div className="privacy-width  w-[780px] !mx-auto">
        <h1 className="text-[20px] md:text-4xl font-semibold text-center">Privacy Policy</h1>

        <p className="!mt-3 md:!mt-14 md:text-[25px]">
        9Stack Software Development Agency (hereinafter referred to as “9Stack”) takes data protection and the privacy of personal data very seriously. We process your data exclusively in accordance with legal requirements, including the Nigeria Data Protection Regulation (NDPR 2019) and the General Data Protection Regulation (GDPR) where applicable. Below, we outline how we process your personal data as a responsible data controller.
        </p>

        {privacySections.map((section, idx) => (
          <section key={idx}>
            <h2 className="!mt-14 text-[18px] font-semibold !mb-4">{section.title}</h2>
            {section.paragraphs.map((text, pIdx) => (
              <p key={pIdx} className="mb-4 leading-[30px] text-[#999999]">
                {text}
              </p>
            ))}
          </section>
        ))}
      </div>
    </main>
  );
}
