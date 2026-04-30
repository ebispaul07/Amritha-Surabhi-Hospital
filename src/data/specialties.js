// src/data/specialties.js
// Central data source for all specialty cards and detail pages

export const specialties = [
  {
    id: 'pain-management',
    title: 'Pain Management',
    tagline: 'Root-cause relief for acute & chronic pain',
    icon: '🦴',
    color: '#C0392B',
    gradient: 'from-red-700 to-rose-500',
    shortDesc:
      'Comprehensive Ayurvedic & Siddha protocols for musculoskeletal and joint disorders — addressing the root cause, not just the symptoms.',
    fullDesc:
      'We provide comprehensive Ayurvedic and Siddha management for both acute and chronic pain conditions, focusing on identifying the root cause rather than just symptom relief. Our clinical experience includes osteoarthritis, rheumatoid arthritis, SLE, cervical and lumbar spondylosis, sciatica, frozen shoulder, IVDP, marma kshatham (post traumatic injury) and other musculoskeletal disorders. Treatment protocols are individualized and may include Panchakarma therapies such as Abhyanga, Kizhi, and Basti, along with internal medications and lifestyle modifications. The goal is to reduce pain, improve joint function, and enhance overall quality of life.',
    conditions: [
      'Osteoarthritis',
      'Rheumatoid Arthritis',
      'SLE',
      'Cervical & Lumbar Spondylosis',
      'Sciatica',
      'Frozen Shoulder',
      'IVDP',
      'Post-traumatic Injury (Marma Kshatham)',
    ],
    treatments: ['Abhyanga', 'Kizhi', 'Basti', 'Internal Medications', 'Lifestyle Modifications'],
    beforeAfterLabel: 'Joint Mobility & Pain Relief',
    youtubeId: 'gnDZ0_hBsX0',
  },
  {
    id: 'fertility-gynecology',
    title: 'Fertility & Gynecological Disorders',
    tagline: 'Restoring hormonal balance & reproductive wellness',
    icon: '🌸',
    color: '#8E44AD',
    gradient: 'from-purple-700 to-pink-500',
    shortDesc:
      'Dedicated Ayurvedic & Siddha care for women\'s health — managing PCOS, infertility, menstrual disorders, and menopausal symptoms naturally.',
    fullDesc:
      'We offer dedicated Ayurvedic and Siddha care for women\'s health with a focus on restoring hormonal balance and reproductive wellness. Our experience includes managing conditions such as PCOS, fibroids, irregular menstrual cycles, dysmenorrhea, leucorrhea, male and female infertility, and menopausal symptoms. Treatment plans are personalized and may include herbal formulations, Panchakarma procedures like Uttarabasti (where appropriate), and lifestyle guidance. The aim is to support natural conception and improve overall reproductive health.',
    conditions: [
      'PCOS / PCOD',
      'Uterine Fibroids',
      'Irregular Menstrual Cycles',
      'Dysmenorrhea',
      'Leucorrhea',
      'Male & Female Infertility',
      'Menopausal Symptoms',
    ],
    treatments: ['Herbal Formulations', 'Uttarabasti', 'Panchakarma', 'Lifestyle Guidance', 'Hormonal Balance Therapy'],
    beforeAfterLabel: 'Hormonal & Reproductive Health',
    youtubeId: 'oqcDmKdfhC4',
  },
  {
    id: 'lifestyle-disorders',
    title: 'Lifestyle Disorders',
    tagline: 'Holistic control of modern metabolic diseases',
    icon: '🌿',
    color: '#27AE60',
    gradient: 'from-emerald-700 to-teal-500',
    shortDesc:
      'Sustainable Ayurvedic approach to diabetes, obesity, hypertension, thyroid imbalances and metabolic syndrome for long-term health.',
    fullDesc:
      'Modern lifestyle diseases require a holistic and sustainable approach. We manage conditions such as diabetes mellitus, obesity, hypertension, thyroid imbalances, and metabolic syndrome using Ayurvedic principles. Treatment includes internal medications, detoxification therapies, structured diet plans, and personalized lifestyle counseling. Emphasis is placed on long-term disease control, prevention of complications, and improved quality of life.',
    conditions: [
      'Diabetes Mellitus',
      'Obesity',
      'Hypertension',
      'Thyroid Imbalances',
      'Metabolic Syndrome',
    ],
    treatments: ['Internal Medications', 'Detoxification Therapies', 'Structured Diet Plans', 'Lifestyle Counseling'],
    beforeAfterLabel: 'Metabolic Health Transformation',
  },
  {
    id: 'skin-hair-care',
    title: 'Skin & Hair Care',
    tagline: 'Natural solutions for lasting skin & hair health',
    icon: '✨',
    color: '#E67E22',
    gradient: 'from-orange-600 to-amber-400',
    shortDesc:
      'Ayurvedic & Siddha dermatology for acne, psoriasis, eczema, pigmentation, hair fall, and premature greying with internal purification.',
    fullDesc:
      'We provide effective Ayurvedic and Siddha solutions for a wide range of dermatological and hair conditions. Our clinical experience includes acne, pigmentation, eczema, psoriasis, fungal infections, hair fall, dandruff, and premature greying. Treatment focuses on internal purification, correction of underlying imbalances, and external therapies using herbal formulations. The aim is to achieve healthy skin and hair with lasting results.',
    conditions: [
      'Acne & Acne Scars',
      'Pigmentation',
      'Eczema',
      'Psoriasis',
      'Fungal Infections',
      'Hair Fall & Dandruff',
      'Premature Greying',
    ],
    treatments: ['Internal Purification', 'Herbal External Therapies', 'Lepanam', 'Takradhara', 'Dietary Corrections'],
    beforeAfterLabel: 'Skin & Hair Transformation',
    youtubeId: 'luTHVZW2i9w',
  },
  {
    id: 'cosmetology',
    title: 'Cosmetology',
    tagline: 'Ayurveda meets modern aesthetics',
    icon: '💆',
    color: '#D4468A',
    gradient: 'from-pink-700 to-rose-400',
    shortDesc:
      'Integrated cosmetology combining Ayurvedic wisdom with modern techniques to address scars, pigmentation, early ageing and dullness.',
    fullDesc:
      'Our cosmetology services combine the wisdom of Ayurveda with selected modern dermatological techniques to achieve safe and visible results. We address concerns such as acne scars, pigmentation, uneven skin tone, dullness, early ageing, and hair thinning. Treatments may include herbal facials, detox therapies, and advanced cosmetology procedures, supported by internal medications and dietary guidance. This integrated approach ensures both immediate improvement and long-term skin health.',
    conditions: [
      'Acne Scars',
      'Pigmentation & Uneven Tone',
      'Dullness',
      'Early Ageing',
      'Hair Thinning',
    ],
    treatments: ['Herbal Facials', 'Detox Therapies', 'Advanced Cosmetology Procedures', 'Internal Medications', 'Dietary Guidance'],
    beforeAfterLabel: 'Skin Glow Transformation',
  },
  {
    id: 'wound-management',
    title: 'Wound Management (Vrana Chikitsa)',
    tagline: 'Accelerating healing of acute & chronic wounds',
    icon: '🩹',
    color: '#2980B9',
    gradient: 'from-blue-700 to-sky-500',
    shortDesc:
      'Expert Ayurvedic wound care for diabetic ulcers, varicose ulcers, infected wounds and non-healing wounds using traditional Shodhana–Ropana protocols.',
    fullDesc:
      'We provide effective care for acute and chronic wounds. Our experience includes diabetic ulcers, varicose ulcers, infected wounds, and non-healing wounds. Treatment involves wound cleansing (Shodhana), healing therapies (Ropana), medicated dressings, and internal medications to promote tissue regeneration. Our approach helps accelerate healing, control infection, and reduce the risk of recurrence.',
    conditions: [
      'Diabetic Ulcers',
      'Varicose Ulcers',
      'Infected Wounds',
      'Non-healing Wounds',
    ],
    treatments: ['Shodhana (Wound Cleansing)', 'Ropana (Healing Therapy)', 'Medicated Dressings', 'Internal Medications', 'Tissue Regeneration Support'],
    beforeAfterLabel: 'Wound Healing Progress',
    youtubeId: 'xXa4Is0WKyg',
  },
  {
    id: 'varicose-veins',
    title: 'Varicose Veins Management',
    tagline: 'Improving venous circulation naturally',
    icon: '💉',
    color: '#16A085',
    gradient: 'from-teal-700 to-cyan-500',
    shortDesc:
      'Ayurvedic & Siddha care for varicose veins — relieving pain, swelling and heaviness, with leech therapy where indicated.',
    fullDesc:
      'We offer Ayurvedic and Siddha management for varicose veins with a focus on improving venous circulation and relieving symptoms. Patients commonly present with pain, swelling, heaviness, skin discoloration, and ulceration. Treatment includes internal herbal medications, external applications, and lifestyle modifications such as leg elevation and exercise. Where indicated, procedures like leech therapy (Jalaukavacharana) are performed to improve blood flow and reduce congestion. The goal is to manage symptoms effectively and prevent disease progression.',
    conditions: [
      'Varicose Veins',
      'Venous Insufficiency',
      'Leg Pain & Swelling',
      'Skin Discoloration',
      'Varicose Ulcers',
    ],
    treatments: ['Internal Herbal Medications', 'External Applications', 'Jalaukavacharana (Leech Therapy)', 'Lifestyle Modifications', 'Compression Therapy'],
    beforeAfterLabel: 'Venous Health Improvement',
    youtubeId: 'cLN-S3uv3lI',
  },
  {
    id: 'neurological-stress',
    title: 'Neurological & Stress-Related Disorders',
    tagline: 'Restoring balance to mind and nervous system',
    icon: '🧠',
    color: '#2C3E7A',
    gradient: 'from-indigo-700 to-blue-500',
    shortDesc:
      'Ayurvedic & Siddha care for migraine, insomnia, anxiety, CVA, facial palsy, Parkinson\'s and other neurological conditions.',
    fullDesc:
      'We provide Ayurvedic and Siddha care for neurological and stress-related conditions, focusing on restoring balance to the nervous system and mind (Manas). Our experience includes migraine, insomnia, anxiety, stress, neuromuscular disorders like CVA, facial palsy, seizure disorders, Parkinson\'s disease, and certain paralytic conditions. Treatments may include therapies such as Shirodhara, Nasya, and Rasayana chikitsa, along with internal medications and lifestyle guidance. The aim is to improve mental clarity, sleep quality, and overall wellbeing.',
    conditions: [
      'Migraine',
      'Insomnia & Anxiety',
      'CVA (Stroke Rehabilitation)',
      'Facial Palsy',
      'Seizure Disorders',
      'Parkinson\'s Disease',
      'Paralytic Conditions',
    ],
    treatments: ['Shirodhara', 'Nasya', 'Rasayana Chikitsa', 'Internal Medications', 'Lifestyle Guidance'],
    beforeAfterLabel: 'Neurological Recovery',
    youtubeId: '9vTuzq4kmiI',
  },
  {
    id: 'respiratory-care',
    title: 'Respiratory Care',
    tagline: 'Strengthening lung function & immunity',
    icon: '🫁',
    color: '#1ABC9C',
    gradient: 'from-teal-600 to-emerald-400',
    shortDesc:
      'Classical Ayurvedic & Siddha protocols for asthma, allergic rhinitis, sinusitis, chronic cough and recurrent respiratory infections.',
    fullDesc:
      'We manage respiratory conditions using classical Ayurvedic and Siddha protocols aimed at strengthening lung function and immunity. Our experience includes bronchial asthma, allergic rhinitis, sinusitis, chronic cough, and recurrent respiratory infections. Treatment includes herbal medicines, detox therapies, and preventive care to reduce frequency and severity of episodes.',
    conditions: [
      'Bronchial Asthma',
      'Allergic Rhinitis',
      'Sinusitis',
      'Chronic Cough',
      'Recurrent Respiratory Infections',
    ],
    treatments: ['Herbal Medicines', 'Detox Therapies', 'Nasya', 'Steam Inhalation', 'Immunity Boosting Protocols'],
    beforeAfterLabel: 'Respiratory Health Improvement',
  },
  {
    id: 'pediatric-care',
    title: 'Pediatric Care (Kaumarabhritya)',
    tagline: 'Gentle & safe Ayurvedic care for children',
    icon: '👶',
    color: '#F39C12',
    gradient: 'from-amber-600 to-yellow-400',
    shortDesc:
      'Safe, effective Ayurvedic care for children — managing recurrent infections, digestive issues, poor appetite and immunity concerns.',
    fullDesc:
      'We provide gentle and safe Ayurvedic care for children based on the principles of Kaumarabhritya. Our services include management of recurrent infections, digestive issues, poor appetite, and immunity-related concerns. Treatments are carefully selected to be safe and effective for children, along with guidance on diet and daily routines.',
    conditions: [
      'Recurrent Infections',
      'Digestive Issues',
      'Poor Appetite',
      'Low Immunity',
    ],
    treatments: ['Child-Safe Herbal Medicines', 'Dietary Guidance', 'Daily Routine Counseling', 'Immunity Building'],
    beforeAfterLabel: 'Child Health Improvement',
  },
  {
    id: 'panchakarma',
    title: 'Panchakarma & Rejuvenation',
    tagline: 'Authentic detox, rejuvenation & vitality',
    icon: '🔥',
    color: '#E74C3C',
    gradient: 'from-red-600 to-orange-400',
    shortDesc:
      'Authentic Panchakarma therapies for deep detoxification, dosha balance, disease management and lasting rejuvenation.',
    fullDesc:
      'We offer authentic Panchakarma therapies for detoxification, disease management, and rejuvenation. These therapies help eliminate toxins (Ama), restore dosha balance, and improve overall health. Panchakarma is recommended both as a preventive measure and as part of treatment for chronic conditions, enhancing vitality and immunity.',
    conditions: [
      'Toxin Accumulation (Ama)',
      'Dosha Imbalance',
      'Chronic Conditions',
      'Stress & Fatigue',
      'Preventive Health',
    ],
    treatments: ['Vamana', 'Virechana', 'Basti', 'Nasya', 'Raktamokshana', 'Abhyanga', 'Shirodhara'],
    beforeAfterLabel: 'Vitality & Detox Results',
  },
  {
    id: 'physiotherapy',
    title: 'Physiotherapy Services',
    tagline: 'Rehabilitation, pain relief & functional recovery',
    icon: '🏃',
    color: '#3498DB',
    gradient: 'from-blue-600 to-sky-400',
    shortDesc:
      'Therapeutic exercises, manual therapy and mobility training complementing Ayurvedic treatments for musculoskeletal recovery.',
    fullDesc:
      'Physiotherapy services are available to support rehabilitation, pain relief, and functional recovery. Treatments include therapeutic exercises, manual therapy, and mobility training tailored to individual needs. These services complement Ayurvedic treatments, especially in musculoskeletal and post-injury conditions.',
    conditions: [
      'Musculoskeletal Disorders',
      'Post-injury Rehabilitation',
      'Post-surgical Recovery',
      'Mobility Limitations',
      'Chronic Pain',
    ],
    treatments: ['Therapeutic Exercises', 'Manual Therapy', 'Mobility Training', 'Electrotherapy', 'Ultrasound Therapy'],
    beforeAfterLabel: 'Functional Recovery Progress',
  },
  {
    id: 'pharmacy',
    title: 'Pharmacy Services',
    tagline: 'High-quality Ayurvedic medicines on-site',
    icon: '💊',
    color: '#1F5D4E',
    gradient: 'from-green-800 to-emerald-600',
    shortDesc:
      'On-premises pharmacy stocking classical formulations and trusted proprietary Ayurvedic medicines, dispensed strictly by prescription.',
    fullDesc:
      'A well-maintained pharmacy is available within the hospital premises, ensuring access to high-quality Ayurvedic medicines. We provide classical formulations as well as trusted proprietary medicines, dispensed strictly according to prescription for safe and effective treatment.',
    conditions: [
      'All Ayurvedic & Siddha Conditions',
    ],
    treatments: ['Classical Ayurvedic Formulations', 'Proprietary Medicines', 'Prescription-based Dispensing'],
    beforeAfterLabel: 'Medicine Quality & Access',
  },
  {
    id: 'laboratory',
    title: 'Laboratory Services',
    tagline: 'Accurate diagnostics for better care',
    icon: '🔬',
    color: '#5D6D7E',
    gradient: 'from-slate-600 to-gray-500',
    shortDesc:
      'In-house laboratory facilities for accurate diagnosis and health monitoring, enabling precise treatment planning and follow-up.',
    fullDesc:
      'Laboratory facilities are available to assist in accurate diagnosis and monitoring of health conditions. Essential investigations are conducted with reliable standards, enabling better treatment planning and follow-up care.',
    conditions: [
      'All Diagnostic Requirements',
    ],
    treatments: ['Blood Tests', 'Urine Analysis', 'Lipid Profile', 'Thyroid Panel', 'Diabetes Monitoring'],
    beforeAfterLabel: 'Diagnostic Accuracy',
  },
  {
    id: 'ambulance',
    title: 'Ambulance Service',
    tagline: '24×7 emergency patient transport',
    icon: '🚑',
    color: '#E74C3C',
    gradient: 'from-red-700 to-red-500',
    shortDesc:
      '24×7 ambulance service for safe and timely patient transport during emergencies, equipped for all situations.',
    fullDesc:
      'We provide 24x7 ambulance services to ensure timely assistance during emergencies. Our ambulance is equipped to handle patient transport safely and efficiently.',
    conditions: [
      'Medical Emergencies',
      'Patient Transfer',
    ],
    treatments: ['24×7 Availability', 'Equipped Ambulance', 'Trained Staff', 'Safe Patient Transport'],
    beforeAfterLabel: 'Emergency Response',
  },
];

export default specialties;
