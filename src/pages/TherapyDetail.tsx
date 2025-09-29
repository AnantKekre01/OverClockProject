import { useParams, Link } from "react-router-dom";

const therapyDetails = {
  vamana: {
    title: "Vamana – Therapeutic Emesis",
    description:
      "Vamana is a cleansing procedure that eliminates excess Kapha dosha through controlled emesis. It is particularly useful for conditions like asthma, chronic allergies, bronchitis, and skin disorders.",
    benefits: [
      "Removes mucus and toxins from the stomach and lungs",
      "Improves respiratory function",
      "Boosts immunity",
      "Balances Kapha dosha"
    ],
    precautions: [
      "Not advised for very young, elderly, or pregnant women",
      "Requires strict preparatory diet (Snehana and Swedana)",
      "Should be performed under supervision of an Ayurvedic practitioner"
    ]
  },
  virechana: {
    title: "Virechana – Therapeutic Purgation",
    description:
      "Virechana is a controlled purgation therapy aimed at eliminating excess Pitta dosha. It cleanses the small intestine and liver, removing accumulated toxins.",
    benefits: [
      "Effective for skin diseases like eczema and psoriasis",
      "Helps with jaundice and liver disorders",
      "Reduces acidity and indigestion",
      "Balances Pitta dosha"
    ],
    precautions: [
      "Not recommended during pregnancy or for patients with weakness",
      "Requires preparatory steps like oleation and sweating",
      "Dietary restrictions must be strictly followed"
    ]
  },
  basti: {
    title: "Basti – Medicated Enema Therapy",
    description:
      "Basti is considered the most important Panchakarma therapy. It introduces medicated oils or decoctions into the colon to cleanse accumulated toxins and balance Vata dosha.",
    benefits: [
      "Treats constipation, arthritis, and back pain",
      "Improves joint flexibility",
      "Supports nervous system health",
      "Balances Vata dosha"
    ],
    precautions: [
      "Not suitable for people with diarrhea or rectal bleeding",
      "Should only be administered by trained practitioners",
      "Requires rest and dietary regulation post-treatment"
    ]
  },
  nasya: {
    title: "Nasya – Nasal Therapy",
    description:
      "Nasya involves administering medicated oils or herbal preparations through the nasal passage. It is beneficial for cleansing the head region and improving mental clarity.",
    benefits: [
      "Relieves sinusitis and migraine",
      "Improves memory and concentration",
      "Clears nasal passages",
      "Balances Kapha and Vata doshas"
    ],
    precautions: [
      "Avoid during pregnancy or immediately after meals",
      "Not advised for very young children or elderly without supervision",
      "Must be performed in calm conditions"
    ]
  },
  raktamokshana: {
    title: "Raktamokshana – Blood Cleansing Therapy",
    description:
      "Raktamokshana is a therapeutic bloodletting process used for detoxification. It is especially effective in treating skin and inflammatory conditions caused by aggravated Pitta dosha.",
    benefits: [
      "Purifies blood naturally",
      "Effective for eczema, acne, and chronic skin issues",
      "Reduces inflammation",
      "Balances Pitta dosha"
    ],
    precautions: [
      "Not suitable for anemic or weak patients",
      "Requires sterile and controlled environment",
      "Must be performed by trained experts"
    ]
  }
};

export default function TherapyDetail() {
  const { id } = useParams();
  const therapy = therapyDetails[id];

  if (!therapy) {
    return (
      <div className="max-w-3xl mx-auto py-12 px-6 text-center">
        <h2 className="text-2xl font-bold mb-4">Therapy Not Found</h2>
        <Link to="/" className="text-primary underline">Go back to home</Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto py-12 px-6">
      <h1 className="text-3xl font-bold mb-6">{therapy.title}</h1>
      <p className="text-muted-foreground leading-relaxed mb-6">
        {therapy.description}
      </p>

      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Benefits</h2>
        <ul className="list-disc list-inside space-y-1 text-muted-foreground">
          {therapy.benefits.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Precautions</h2>
        <ul className="list-disc list-inside space-y-1 text-muted-foreground">
          {therapy.precautions.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      </div>

      <Link to="/" className="inline-block mt-6 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition">
        ← Back to Therapies
      </Link>
    </div>
  );
}
