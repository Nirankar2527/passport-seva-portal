import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type LanguageCode = 'EN' | 'HI' | 'BN' | 'TA' | 'MR' | 'GU';

export interface LanguageContextType {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: (key: string, fallback?: string) => string;
}

const translations: Record<LanguageCode, Record<string, string>> = {
  EN: {
    // Top Bar
    gov_india: 'भारत सरकार | Government of India',
    mea: 'विदेश मंत्रालय | Ministry of External Affairs',
    adjust_text_size: 'Adjust Text Size (Accessibility)',
    decrease_font: 'Decrease Text Size (A-)',
    standard_font: 'Standard Text Size (A)',
    increase_font: 'Increase Text Size (A+)',

    // Header Branding & Navigation
    portal_name: 'Passport Seva',
    portal_tag: 'PORTAL 2.0',
    portal_subtext: 'Ministry of External Affairs • Government of India',
    nav_home: 'Home / Dashboard',
    nav_apply: 'Apply for Passport',
    nav_track: 'Track Status',
    nav_specimen: 'Specimen E-Passport',
    nav_appointments: 'PSK Availability',
    nav_doc_advisor: 'Document Advisor',
    nav_fee_calc: 'Fee Calculator',
    nav_notifications: 'Notifications',

    // Header Auth
    existing_user_login: 'Existing User Login',
    new_user_reg: 'New User Registration',
    verified: 'Verified',
    logout: 'Log Out of Passport Seva',

    // Local Storage Banner
    local_storage_title: 'Local Computer Storage Active:',
    local_storage_desc: 'All registration credentials and passport records are stored locally on your device.',
    manage_local_db: 'Manage Local Database (Backup / Import)',

    // Hero Section
    official_portal_badge: 'Official Portal • Ministry of External Affairs',
    welcome_title: 'Welcome to Passport Seva Portal',
    welcome_desc: 'Apply for fresh or renewal passports, book appointments at 500+ PSKs & POPSKs, track police verification in real-time, and download your e-Passport specimen.',
    btn_register_hero: 'New User Registration',
    btn_login_hero: 'Existing User Login',

    // Gateway Cards
    gateway_title: 'Citizen Service Gateway',
    card1_title: 'New User Registration',
    card1_desc: 'Register with your local Passport Office (RPO) to apply for Fresh or Re-issue Passports.',
    card1_btn: 'Register Now',
    card2_title: 'Existing User Login',
    card2_desc: 'Login with your credentials to fill forms, view active applications, and schedule appointments.',
    card2_btn: 'Login to Account',
    card3_title: 'Track Application Status',
    card3_desc: 'Check real-time application processing, police verification dispatch, and speed post delivery.',
    card3_btn: 'Track by ARN',
    card4_title: 'Appointment Availability',
    card4_desc: 'Check earliest appointment slots at PSKs & Post Office Passport Seva Kendras across India.',
    card4_btn: 'Check Available Dates',

    // Quick Utilities
    quick_tools_title: 'Citizen Quick Utilities',
    tool_doc_title: 'Document Advisor',
    tool_doc_desc: 'Know exact papers required for your application type.',
    tool_fee_title: 'Fee Calculator',
    tool_fee_desc: 'Calculate exact fee for Normal & Tatkaal services.',
    tool_psk_title: 'PSK Locator',
    tool_psk_desc: 'Locate nearest Kendra across all Indian states.',
    tool_notif_title: 'Notifications',
    tool_notif_desc: 'View automated SMS & email dispatch logs.',

    // Citizen Dashboard
    my_dashboard: 'Citizen Services Dashboard',
    welcome_back: 'Welcome back,',
    registered_rpo: 'Registered RPO:',
    my_applications: 'My Submitted Passport Applications',
    no_applications: 'No passport applications found under this account.',
    apply_new_btn: 'Apply for Fresh / Renewal Passport',
    download_pdf: 'Download Passport PDF',
    download_receipt: 'Appointment Receipt',
    view_specimen: 'View E-Passport',
    status_submitted: 'Application Submitted',
    status_fee_paid: 'Fee Paid & Verified',
    status_appt_booked: 'Appointment Confirmed',
    status_psk_visited: 'Biometrics Captured at PSK',
    status_police_inq: 'Police Verification in Progress',
    status_police_clear: 'Police Clearance Granted',
    status_printing: 'Passport Printed & Chip Encoded',
    status_dispatched: 'Passport Dispatched via Speed Post',

    // Track Application
    track_heading: 'Track Passport Application Status',
    track_subheading: 'Enter your 15-character Application Reference Number (ARN) and Date of Birth to view live status.',
    arn_label: 'Application Reference Number (ARN)',
    dob_label: 'Date of Birth (DD/MM/YYYY)',
    btn_track: 'Track Application Status',
    timeline_title: 'Application Progress Timeline',
    current_status: 'Current Status:',
    applicant_details: 'Applicant Details',
    appointment_details: 'Appointment Details',

    // PSK Availability
    psk_title: 'PSK Appointment Slot Availability',
    psk_subtitle: 'Check real-time appointment availability across Passport Seva Kendras (PSK) and Post Office PSKs (POPSK).',
    select_rpo_label: 'Select Passport Office (RPO)',
    normal_quota: 'Normal Quota',
    tatkaal_quota: 'Tatkaal Quota',
    earliest_date: 'Earliest Available Date',
    total_slots: 'Available Slots',

    // Document Advisor
    doc_advisor_title: 'Passport Document Advisor',
    doc_advisor_subtitle: 'Find exact document requirements tailored to your age, application type, and employment status.',
    service_type: 'Service Required',
    applicant_age_group: 'Age Category',
    required_documents: 'Required Mandatory Documents',
    proof_dob: 'Proof of Date of Birth',
    proof_address: 'Proof of Present Address',
    non_ecr_proof: 'Proof for Non-ECR Category',

    // Fee Calculator
    fee_calc_title: 'Official Passport Fee Calculator',
    fee_calc_subtitle: 'Calculate exact government fees for Ordinary, Tatkaal, Minor, and Jumbo booklet applications.',
    calc_service_type: 'Application Type',
    calc_age_category: 'Applicant Category',
    calc_booklet_pages: 'Booklet Size (Pages)',
    calc_scheme: 'Application Scheme',
    total_fee_payable: 'Total Government Fee Payable:',

    // Notifications
    notif_heading: 'Notifications & Dispatch Logs',
    notif_subheading: 'Real-time status updates and automated notifications triggered as your passport application advances through processing stages.',
    unread_badge: 'Unread Alerts',
    dispatch_type: 'Dispatch Method',
    sent_to: 'Recipient:',

    // Auth Barrier
    auth_barrier_heading: 'Authentication Required',
    auth_barrier_login_btn: 'Login with Existing Account',
    auth_barrier_reg_btn: 'Register New Citizen Account',

    // Auth Modal
    modal_login_tab: 'Citizen Login',
    modal_reg_tab: 'New User Registration',
    login_id_label: 'Login ID / Email Address',
    password_label: 'Password',
    btn_login_submit: 'Login to Citizen Portal',
    btn_reg_submit: 'Register & Create Citizen Profile',
    given_name: 'Given Name (First + Middle)',
    surname: 'Surname (Last Name)',
    mobile_num: 'Mobile Number',
    passport_office: 'Passport Office (RPO)',

    // Footer
    footer_mea_desc: 'Consular, Passport and Visa (CPV) Division, Ministry of External Affairs, Government of India.',
    iso_certified: 'ISO 9001:2015 Certified Portal',
    essential_services: 'Essential Services',
    important_portals: 'Important Portals',
    national_support: 'National Support',
    toll_free_label: 'Toll-Free Call Centre:',
    all_rights_reserved: '© 2026 Passport Seva Portal, Ministry of External Affairs, Government of India. All Rights Reserved.',
    accessibility_statement: 'Accessibility Statement',
    privacy_policy: 'Privacy Policy',
    terms_of_use: 'Terms of Use',
  },

  HI: {
    // Top Bar
    gov_india: 'भारत सरकार | Government of India',
    mea: 'विदेश मंत्रालय | Ministry of External Affairs',
    adjust_text_size: 'टेक्स्ट का आकार बदलें (सुलभता)',
    decrease_font: 'छोटा आकार (A-)',
    standard_font: 'सामान्य आकार (A)',
    increase_font: 'बड़ा आकार (A+)',

    // Header Branding & Navigation
    portal_name: 'पासपोर्ट सेवा',
    portal_tag: 'पोर्टल 2.0',
    portal_subtext: 'विदेश मंत्रालय • भारत सरकार',
    nav_home: 'होम / डैशबोर्ड',
    nav_apply: 'पासपोर्ट आवेदन',
    nav_track: 'स्थिति ट्रैक करें',
    nav_specimen: 'नमूना ई-पासपोर्ट',
    nav_appointments: 'पीएसके उपलब्धता',
    nav_doc_advisor: 'दस्तावेज़ सलाहकार',
    nav_fee_calc: 'शुल्क गणक',
    nav_notifications: 'सूचनाएं',

    // Header Auth
    existing_user_login: 'मौजूदा उपयोगकर्ता लॉगिन',
    new_user_reg: 'नया उपयोगकर्ता पंजीकरण',
    verified: 'सत्यापित',
    logout: 'लॉग आउट करें',

    // Local Storage Banner
    local_storage_title: 'स्थानीय संग्रहण सक्रिय:',
    local_storage_desc: 'सभी पंजीकरण विवरण और पासपोर्ट रिकॉर्ड आपके उपकरण पर स्थानीय रूप से सुरक्षित हैं।',
    manage_local_db: 'डेटाबेस प्रबंधित करें (बैकअप / आयात)',

    // Hero Section
    official_portal_badge: 'आधिकारिक पोर्टल • विदेश मंत्रालय',
    welcome_title: 'पासपोर्ट सेवा पोर्टल में आपका स्वागत है',
    welcome_desc: 'नए या नवीनीकरण पासपोर्ट के लिए आवेदन करें, 500+ पीएसके पर अपॉइंटमेंट बुक करें, वास्तविक समय में पुलिस सत्यापन ट्रैक करें और अपना ई-पासपोर्ट डाउनलोड करें।',
    btn_register_hero: 'नया उपयोगकर्ता पंजीकरण',
    btn_login_hero: 'मौजूदा उपयोगकर्ता लॉगिन',

    // Gateway Cards
    gateway_title: 'नागरिक सेवा प्रवेश द्वार',
    card1_title: 'नया उपयोगकर्ता पंजीकरण',
    card1_desc: 'नए या पुनः जारी पासपोर्ट के लिए आवेदन करने हेतु अपने स्थानीय पासपोर्ट कार्यालय में पंजीकरण करें।',
    card1_btn: 'अभी पंजीकरण करें',
    card2_title: 'मौजूदा उपयोगकर्ता लॉगिन',
    card2_desc: 'फॉर्म भरने, सक्रिय आवेदन देखने और अपॉइंटमेंट शेड्यूल करने के लिए लॉगिन करें।',
    card2_btn: 'खाते में लॉगिन करें',
    card3_title: 'आवेदन स्थिति ट्रैक करें',
    card3_desc: 'वास्तविक समय प्रसंस्करण, पुलिस सत्यापन और स्पीड पोस्ट डिलीवरी स्थिति देखें।',
    card3_btn: 'एआरएन से ट्रैक करें',
    card4_title: 'अपॉइंटमेंट उपलब्धता',
    card4_desc: 'भारत भर के पीएसके और डाकघर केंद्रों पर उपलब्ध निकटतम स्लॉट देखें।',
    card4_btn: 'उपलब्ध तिथियां देखें',

    // Quick Utilities
    quick_tools_title: 'नागरिक त्वरित सुविधाएं',
    tool_doc_title: 'दस्तावेज़ सलाहकार',
    tool_doc_desc: 'अपने आवेदन के लिए आवश्यक सटीक दस्तावेज़ जानें।',
    tool_fee_title: 'शुल्क गणक',
    tool_fee_desc: 'सामान्य और तत्काल सेवाओं के लिए सटीक शुल्क की गणना करें।',
    tool_psk_title: 'पीएसके लोकेटर',
    tool_psk_desc: 'सभी भारतीय राज्यों में निकटतम केंद्र खोजें।',
    tool_notif_title: 'सूचनाएं',
    tool_notif_desc: 'स्वचालित एसएमएस और ईमेल प्रेषण लॉग देखें।',

    // Citizen Dashboard
    my_dashboard: 'नागरिक सेवा डैशबोर्ड',
    welcome_back: 'स्वागत है,',
    registered_rpo: 'पंजीकृत आरपीओ:',
    my_applications: 'आपके पासपोर्ट आवेदन',
    no_applications: 'इस खाते के तहत कोई पासपोर्ट आवेदन नहीं मिला।',
    apply_new_btn: 'नए / नवीनीकरण पासपोर्ट के लिए आवेदन करें',
    download_pdf: 'पासपोर्ट पीडीएफ डाउनलोड करें',
    download_receipt: 'अपॉइंटमेंट रसीद',
    view_specimen: 'ई-पासपोर्ट देखें',
    status_submitted: 'आवेदन सफलतापूर्वक जमा हुआ',
    status_fee_paid: 'शुल्क भुगतान सत्यापित',
    status_appt_booked: 'अपॉइंटमेंट की पुष्टि',
    status_psk_visited: 'पीएसके में बायोमेट्रिक्स दर्ज',
    status_police_inq: 'पुलिस सत्यापन प्रगति पर है',
    status_police_clear: 'पुलिस क्लीयरेंस स्वीकृत',
    status_printing: 'पासपोर्ट मुद्रित एवं चिप एन्कोडेड',
    status_dispatched: 'स्पीड पोस्ट द्वारा प्रेषित',

    // Track Application
    track_heading: 'पासपोर्ट आवेदन की स्थिति ट्रैक करें',
    track_subheading: 'लाइव स्थिति देखने के लिए अपना 15-अंकीय एप्लिकेशन संदर्भ संख्या (ARN) और जन्म तिथि दर्ज करें।',
    arn_label: 'आवेदन संदर्भ संख्या (ARN)',
    dob_label: 'जन्म तिथि (दिन/माह/वर्ष)',
    btn_track: 'स्थिति ट्रैक करें',
    timeline_title: 'आवेदन प्रगति समयरेखा',
    current_status: 'वर्तमान स्थिति:',
    applicant_details: 'आवेदक का विवरण',
    appointment_details: 'अपॉइंटमेंट का विवरण',

    // PSK Availability
    psk_title: 'पीएसके अपॉइंटमेंट स्लॉट उपलब्धता',
    psk_subtitle: 'पासपोर्ट सेवा केंद्रों (PSK) और डाकघर PSK (POPSK) पर वास्तविक समय स्लॉट उपलब्धता देखें।',
    select_rpo_label: 'पासपोर्ट कार्यालय (RPO) चुनें',
    normal_quota: 'सामान्य कोटा',
    tatkaal_quota: 'तत्काल कोटा',
    earliest_date: 'निकटतम उपलब्ध तिथि',
    total_slots: 'उपलब्ध स्लॉट',

    // Document Advisor
    doc_advisor_title: 'पासपोर्ट दस्तावेज़ सलाहकार',
    doc_advisor_subtitle: 'अपनी आयु, आवेदन प्रकार और स्थिति के अनुसार सटीक आवश्यक दस्तावेज़ जानें।',
    service_type: 'सेवा का प्रकार',
    applicant_age_group: 'आयु वर्ग',
    required_documents: 'अनिवार्य आवश्यक दस्तावेज़',
    proof_dob: 'जन्म तिथि का प्रमाण',
    proof_address: 'वर्तमान पते का प्रमाण',
    non_ecr_proof: 'गैर-ईसीआर श्रेणी प्रमाण',

    // Fee Calculator
    fee_calc_title: 'आधिकारिक पासपोर्ट शुल्क गणक',
    fee_calc_subtitle: 'सामान्य, तत्काल, नाबालिग और 60-पृष्ठ बुकलेट अनुप्रयोगों के लिए सटीक सरकारी शुल्क जानें।',
    calc_service_type: 'आवेदन का प्रकार',
    calc_age_category: 'आवेदक श्रेणी',
    calc_booklet_pages: 'बुकलेट आकार (पृष्ठ)',
    calc_scheme: 'आवेदन योजना',
    total_fee_payable: 'कुल देय सरकारी शुल्क:',

    // Notifications
    notif_heading: 'सूचनाएं एवं प्रेषण लॉग',
    notif_subheading: 'पासपोर्ट आवेदन के विभिन्न चरणों से गुजरने पर प्राप्त स्वचालित संदेश और ईमेल अलर्ट।',
    unread_badge: 'अपठित सूचनाएं',
    dispatch_type: 'प्रेषण का प्रकार',
    sent_to: 'प्राप्तकर्ता:',

    // Auth Barrier
    auth_barrier_heading: 'प्रमाणीकरण आवश्यक है',
    auth_barrier_login_btn: 'मौजूदा खाते से लॉगिन करें',
    auth_barrier_reg_btn: 'नया नागरिक खाता पंजीकृत करें',

    // Auth Modal
    modal_login_tab: 'नागरिक लॉगिन',
    modal_reg_tab: 'नया उपयोगकर्ता पंजीकरण',
    login_id_label: 'लॉगिन आईडी / ईमेल पता',
    password_label: 'पासवर्ड',
    btn_login_submit: 'नागरिक पोर्टल में लॉगिन करें',
    btn_reg_submit: 'पंजीकरण करें और प्रोफ़ाइल बनाएं',
    given_name: 'दिया गया नाम (प्रथम + मध्य)',
    surname: 'उपनाम (अंतिम नाम)',
    mobile_num: 'मोबाइल नंबर',
    passport_office: 'पासपोर्ट कार्यालय (RPO)',

    // Footer
    footer_mea_desc: 'कांसुलर, पासपोर्ट और वीजा (सीपीवी) प्रभाग, विदेश मंत्रालय, भारत सरकार।',
    iso_certified: 'आईएसओ 9001:2015 प्रमाणित पोर्टल',
    essential_services: 'आवश्यक सेवाएं',
    important_portals: 'महत्वपूर्ण पोर्टल',
    national_support: 'राष्ट्रीय सहायता',
    toll_free_label: 'टोल-फ्री कॉल सेंटर:',
    all_rights_reserved: '© 2026 पासपोर्ट सेवा पोर्टल, विदेश मंत्रालय, भारत सरकार। सर्वाधिकार सुरक्षित।',
    accessibility_statement: 'सुलभता विवरण',
    privacy_policy: 'गोपनीयता नीति',
    terms_of_use: 'उपयोग की शर्तें',
  },

  BN: {
    // Top Bar
    gov_india: 'ভারত সরকার | Government of India',
    mea: 'বিদেশ মন্ত্রক | Ministry of External Affairs',
    adjust_text_size: 'পাঠ্যের আকার পরিবর্তন করুন',
    decrease_font: 'ছোট আকার (A-)',
    standard_font: 'স্বাভাবিক আকার (A)',
    increase_font: 'বড় আকার (A+)',

    // Header Branding & Navigation
    portal_name: 'পাসপোর্ট সেবা',
    portal_tag: 'পোর্টাল ২.০',
    portal_subtext: 'বিদেশ মন্ত্রক • ভারত সরকার',
    nav_home: 'হোম / ড্যাশবোর্ড',
    nav_apply: 'পাসপোর্ট আবেদন',
    nav_track: 'স্ট্যাটাস ট্র্যাক করুন',
    nav_specimen: 'নমুনা ই-পাসপোর্ট',
    nav_appointments: 'পিএসকে উপলব্ধতা',
    nav_doc_advisor: 'নথি উপদেষ্টা',
    nav_fee_calc: 'ফি গণক',
    nav_notifications: 'বিজ্ঞপ্তি',

    // Header Auth
    existing_user_login: 'ব্যবহারকারী লগইন',
    new_user_reg: 'নতুন ব্যবহারকারী নিবন্ধন',
    verified: 'যাচাইকৃত',
    logout: 'লগ আউট করুন',

    // Local Storage Banner
    local_storage_title: 'স্থানীয় সঞ্চয়স্থান সক্রিয়:',
    local_storage_desc: 'সমস্ত নিবন্ধন তথ্য এবং পাসপোর্ট রেকর্ড আপনার ডিভাইসে সুরক্ষিত রয়েছে।',
    manage_local_db: 'ডাটাবেস পরিচালনা (ব্যাকআপ / আমদানি)',

    // Hero Section
    official_portal_badge: 'অফিসিয়াল পোর্টাল • বিদেশ মন্ত্রক',
    welcome_title: 'পাসপোর্ট সেবা পোর্টালে স্বাগতম',
    welcome_desc: 'নতুন বা পুনর্নবীকরণ পাসপোর্টের আবেদন করুন, ৫০০+ পিএসকে-তে অ্যাপয়েন্টমেন্ট বুক করুন এবং আপনার ই-পাসপোর্ট ডাউনলোড করুন।',
    btn_register_hero: 'নতুন নিবন্ধন',
    btn_login_hero: 'ব্যবহারকারী লগইন',

    // Gateway Cards
    gateway_title: 'নাগরিক সেবা প্রবেশদ্বার',
    card1_title: 'নতুন ব্যবহারকারী নিবন্ধন',
    card1_desc: 'নতুন বা পুনঃইস্যু পাসপোর্টের আবেদনের জন্য স্থানীয় পাসপোর্ট অফিসে নিবন্ধন করুন।',
    card1_btn: 'নিবন্ধন করুন',
    card2_title: 'বিদ্যমান ব্যবহারকারী লগইন',
    card2_desc: 'ফর্ম পূরণ করতে এবং সক্রিয় আবেদন দেখতে লগইন করুন।',
    card2_btn: 'অ্যাকাউন্টে লগইন করুন',
    card3_title: 'আবেদনের স্থিতি ট্র্যাক করুন',
    card3_desc: 'রিয়েল-টাইম প্রক্রিয়াকরণ এবং স্পিড পোস্ট ডেলিভারি স্থিতি দেখুন।',
    card3_btn: 'এআরএন দিয়ে ট্র্যাক করুন',
    card4_title: 'অ্যাপয়েন্টমেন্ট উপলব্ধতা',
    card4_desc: 'নিকটতম কেন্দ্রগুলিতে উপলব্ধ অ্যাপয়েন্টমেন্ট স্লট পরীক্ষা করুন।',
    card4_btn: 'উপলব্ধ তারিখ দেখুন',

    // Quick Utilities
    quick_tools_title: 'নাগরিক দ্রুত সেবা',
    tool_doc_title: 'নথি উপদেষ্টা',
    tool_doc_desc: 'প্রয়োজনীয় সঠিক নথিপত্র জানুন।',
    tool_fee_title: 'ফি গণক',
    tool_fee_desc: 'সঠিক সরকারি ফি গণনা করুন।',
    tool_psk_title: 'পিএসকে লোকেটার',
    tool_psk_desc: 'নিকটতম কেন্দ্র খুঁজুন।',
    tool_notif_title: 'বিজ্ঞপ্তি',
    tool_notif_desc: 'এসএমএস এবং ইমেল লগ দেখুন।',

    // Citizen Dashboard
    my_dashboard: 'নাগরিক সেবা ড্যাশবোর্ড',
    welcome_back: 'স্বাগতম,',
    registered_rpo: 'নিবন্ধিত আরপিও:',
    my_applications: 'আপনার পাসপোর্ট আবেদনসমূহ',
    no_applications: 'কোনো পাসপোর্ট আবেদন পাওয়া যায়নি।',
    apply_new_btn: 'নতুন / পুনর্নবীকরণ পাসপোর্টের আবেদন করুন',
    download_pdf: 'পাসপোর্ট পিডিএফ ডাউনলোড করুন',
    download_receipt: 'অ্যাপয়েন্টমেন্ট রসিদ',
    view_specimen: 'ই-পাসপোর্ট দেখুন',
    status_submitted: 'আবেদন জমা দেওয়া হয়েছে',
    status_fee_paid: 'ফি পরিশোধ যাচাইকৃত',
    status_appt_booked: 'অ্যাপয়েন্টমেন্ট নিশ্চিত',
    status_psk_visited: 'বায়োমেট্রিক্স সম্পন্ন',
    status_police_inq: 'পুলিশ যাচাইকরণ চলছে',
    status_police_clear: 'পুলিশ ছাড়পত্র মঞ্জুর',
    status_printing: 'পাসপোর্ট মুদ্রিত',
    status_dispatched: 'স্পিড পোস্টে প্রেরিত',

    // Track Application
    track_heading: 'পাসপোর্ট আবেদনের স্থিতি ট্র্যাক করুন',
    track_subheading: 'আপনার ১৫-সংখ্যার এআরএন এবং জন্ম তারিখ লিখুন।',
    arn_label: 'অ্যাপ্লিকেশন রেফারেন্স নম্বর (ARN)',
    dob_label: 'জন্ম তারিখ (DD/MM/YYYY)',
    btn_track: 'স্থিতি ট্র্যাক করুন',
    timeline_title: 'আবেদন অগ্রগতির সময়রেখা',
    current_status: 'বর্তমান স্থিতি:',
    applicant_details: 'আবেদনকারীর বিবরণ',
    appointment_details: 'অ্যাপয়েন্টমেন্টের বিবরণ',

    // PSK Availability
    psk_title: 'পিএসকে অ্যাপয়েন্টমেন্ট উপলব্ধতা',
    psk_subtitle: 'পাসপোর্ট সেবা কেন্দ্রে রিয়েল-টাইম স্লট উপলব্ধতা পরীক্ষা করুন।',
    select_rpo_label: 'পাসপোর্ট অফিস (RPO) নির্বাচন করুন',
    normal_quota: 'সাধারণ কোটা',
    tatkaal_quota: 'তাত্কাল কোটা',
    earliest_date: 'নিকটতম উপলব্ধ তারিখ',
    total_slots: 'উপলব্ধ স্লট',

    // Document Advisor
    doc_advisor_title: 'পাসপোর্ট নথি উপদেষ্টা',
    doc_advisor_subtitle: 'আপনার বিভাগ অনুযায়ী প্রয়োজনীয় সঠিক নথি খুঁজুন।',
    service_type: 'সেবার প্রকার',
    applicant_age_group: 'বয়স বিভাগ',
    required_documents: 'বাধ্যতামূলক প্রয়োজনীয় নথি',
    proof_dob: 'জন্ম তারিখের প্রমাণ',
    proof_address: 'বর্তমান ঠিকানার প্রমাণ',
    non_ecr_proof: 'নন-ইসিআর প্রমাণ',

    // Fee Calculator
    fee_calc_title: 'অফিসিয়াল পাসপোর্ট ফি গণক',
    fee_calc_subtitle: 'সাধারণ ও তাত্কাল আবেদনের জন্য সঠিক ফি হিসাব করুন।',
    calc_service_type: 'আবেদনের প্রকার',
    calc_age_category: 'আবেদনকারী বিভাগ',
    calc_booklet_pages: 'বুকলেট পৃষ্ঠা সংখ্যা',
    calc_scheme: 'আবেদন স্কিম',
    total_fee_payable: 'মোট প্রদেয় সরকারি ফি:',

    // Notifications
    notif_heading: 'বিজ্ঞপ্তি ও প্রেরণ লগ',
    notif_subheading: 'পাসপোর্ট প্রক্রিয়াকরণের সাথে স্বয়ংক্রিয় বিজ্ঞপ্তি ও অ্যালার্ট।',
    unread_badge: 'অপঠিত বিজ্ঞপ্তি',
    dispatch_type: 'প্রেরণ পদ্ধতি',
    sent_to: 'প্রাপক:',

    // Auth Barrier
    auth_barrier_heading: 'প্রমাণীকরণ প্রয়োজন',
    auth_barrier_login_btn: 'বিদ্যমান অ্যাকাউন্টে লগইন করুন',
    auth_barrier_reg_btn: 'নতুন অ্যাকাউন্ট তৈরি করুন',

    // Auth Modal
    modal_login_tab: 'নাগরিক লগইন',
    modal_reg_tab: 'নতুন নিবন্ধন',
    login_id_label: 'লগইন আইডি / ইমেল',
    password_label: 'পাসওয়ার্ড',
    btn_login_submit: 'লগইন করুন',
    btn_reg_submit: 'নিবন্ধন করুন',
    given_name: 'নাম (প্রথম + মধ্য)',
    surname: 'পদবি (শেষ নাম)',
    mobile_num: 'মোবাইল নম্বর',
    passport_office: 'পাসপোর্ট অফিস (RPO)',

    // Footer
    footer_mea_desc: 'কনস্যুলার, পাসপোর্ট এবং ভিসা বিভাগ, বিদেশ মন্ত্রক, ভারত সরকার।',
    iso_certified: 'ISO 9001:2015 সার্টিফাইড পোর্টাল',
    essential_services: 'প্রয়োজনীয় সেবাসমূহ',
    important_portals: 'গুরুত্বপূর্ণ পোর্টাল',
    national_support: 'জাতীয় সহায়তা',
    toll_free_label: 'টোল-ফ্রি কল সেন্টার:',
    all_rights_reserved: '© ২০২৬ পাসপোর্ট সেবা পোর্টাল, বিদেশ মন্ত্রক, ভারত সরকার। সর্বস্বত্ব সংরক্ষিত।',
    accessibility_statement: 'অ্যাক্সেসিবিলিটি বিবৃতি',
    privacy_policy: 'গোপনীয়তা নীতি',
    terms_of_use: 'ব্যবহারের শর্তাবলী',
  },

  TA: {
    // Top Bar
    gov_india: 'இந்திய அரசு | Government of India',
    mea: 'வெளியுறவு அமைச்சகம் | Ministry of External Affairs',
    adjust_text_size: 'எழுத்து அளவை மாற்றவும்',
    decrease_font: 'சிறிய அளவு (A-)',
    standard_font: 'சாதாரண அளவு (A)',
    increase_font: 'பெரிய அளவு (A+)',

    // Header Branding & Navigation
    portal_name: 'பாஸ்போர்ட் சேவா',
    portal_tag: 'போர்டல் 2.0',
    portal_subtext: 'வெளியுறவு அமைச்சகம் • இந்திய அரசு',
    nav_home: 'முகப்பு / டேஷ்போர்டு',
    nav_apply: 'பாஸ்போர்ட் விண்ணப்பம்',
    nav_track: 'நிலை அறிதல்',
    nav_specimen: 'மாதிரி இ-பாஸ்போர்ட்',
    nav_appointments: 'பிஎஸ்கே இருப்பு',
    nav_doc_advisor: 'ஆவண ஆலோசகர்',
    nav_fee_calc: 'கட்டணக் கணக்கீடு',
    nav_notifications: 'அறிவிப்புகள்',

    // Header Auth
    existing_user_login: 'உள்நுழைவு',
    new_user_reg: 'புதிய பயனர் பதிவு',
    verified: 'சரிபார்க்கப்பட்டது',
    logout: 'வெளியேறு',

    // Local Storage Banner
    local_storage_title: 'உள்ளூர் சேமிப்பகம் செயலில் உள்ளது:',
    local_storage_desc: 'அனைத்து பதிவு விவரங்களும் உங்கள் சாதனத்தில் உள்ளூரில் சேமிக்கப்பட்டுள்ளன.',
    manage_local_db: 'தரவுத்தள மேலாண்மை (காப்பு / இறக்குமதி)',

    // Hero Section
    official_portal_badge: 'அதிகாரப்பூர்வ தளம் • வெளியுறவு அமைச்சகம்',
    welcome_title: 'பாஸ்போர்ட் சேவா போர்ட்டலுக்கு வரவேற்கிறோம்',
    welcome_desc: 'புதிய பாஸ்போர்ட்டுக்கு விண்ணப்பிக்கவும், 500+ PSK-களில் முன்பதிவு செய்யவும் மற்றும் இ-பாஸ்போர்ட்டை பதிவிறக்கவும்.',
    btn_register_hero: 'புதிய பயனர் பதிவு',
    btn_login_hero: 'பயனர் உள்நுழைவு',

    // Gateway Cards
    gateway_title: 'குடிமக்கள் சேவை நுழைவாயில்',
    card1_title: 'புதிய பயனர் பதிவு',
    card1_desc: 'புதிய பாஸ்போர்ட்டுக்கு விண்ணப்பிக்க உங்கள் பிராந்திய பாஸ்போர்ட் அலுவலகத்தில் பதிவு செய்யவும்.',
    card1_btn: 'இப்போதே பதிவு செய்',
    card2_title: 'உள்நுழைவு',
    card2_desc: 'படிவங்களை நிரப்பவும் உங்கள் விண்ணப்பங்களைக் காணவும் உள்நுழைக.',
    card2_btn: 'கணக்கில் உள்நுழையவும்',
    card3_title: 'விண்ணப்ப நிலை அறிதல்',
    card3_desc: 'நிகழ்நேர செயல்முறை மற்றும் அஞ்சல் விநியோக நிலையை அறியவும்.',
    card3_btn: 'ARN மூலம் கண்காணிக்கவும்',
    card4_title: 'முன்பதிவு இருப்பு விவரம்',
    card4_desc: 'PSK மையங்களில் கிடைக்கக்கூடிய முன்பதிவு தேதிகளை சரிபார்க்கவும்.',
    card4_btn: 'தேதிகளைப் பார்க்கவும்',

    // Quick Utilities
    quick_tools_title: 'விரைவு சேவைகள்',
    tool_doc_title: 'ஆவண ஆலோசகர்',
    tool_doc_desc: 'தேவையான சரியான ஆவணங்களை அறியவும்.',
    tool_fee_title: 'கட்டணக் கணக்கீடு',
    tool_fee_desc: 'சரியான அரசு கட்டணத்தைக் கணக்கிடுங்கள்.',
    tool_psk_title: 'PSK இருப்பிடம்',
    tool_psk_desc: 'அருகிலுள்ள மையத்தைக் கண்டறியவும்.',
    tool_notif_title: 'அறிவிப்புகள்',
    tool_notif_desc: 'SMS மற்றும் மின்னஞ்சல் பதிவுகளைப் பார்க்கவும்.',

    // Citizen Dashboard
    my_dashboard: 'குடிமக்கள் சேவை டேஷ்போர்டு',
    welcome_back: 'வரவேற்கிறோம்,',
    registered_rpo: 'பதிவுசெய்யப்பட்ட RPO:',
    my_applications: 'உங்கள் பாஸ்போர்ட் விண்ணப்பங்கள்',
    no_applications: 'விண்ணப்பங்கள் எதுவும் காணப்படவில்லை.',
    apply_new_btn: 'புதிய பாஸ்போர்ட்டுக்கு விண்ணப்பிக்கவும்',
    download_pdf: 'பாஸ்போர்ட் PDF பதிவிறக்கு',
    download_receipt: 'முன்பதிவு ரசீது',
    view_specimen: 'இ-பாஸ்போர்ட் பார்க்க',
    status_submitted: 'விண்ணப்பம் சமர்ப்பிக்கப்பட்டது',
    status_fee_paid: 'கட்டணம் சரிபார்க்கப்பட்டது',
    status_appt_booked: 'முன்பதிவு உறுதி செய்யப்பட்டது',
    status_psk_visited: 'பயோமெட்ரிக்ஸ் பதிவு செய்யப்பட்டது',
    status_police_inq: 'காவல்துறை சரிபார்ப்பு நடக்கிறது',
    status_police_clear: 'காவல்துறை அனுமதி வழங்கப்பட்டது',
    status_printing: 'பாஸ்போர்ட் அச்சிடப்பட்டது',
    status_dispatched: 'அஞ்சலில் அனுப்பப்பட்டது',

    // Track Application
    track_heading: 'பாஸ்போர்ட் விண்ணப்ப நிலையை அறியவும்',
    track_subheading: 'உங்கள் 15-இலக்க ARN மற்றும் பிறந்த தேதியை உள்ளிடவும்.',
    arn_label: 'விண்ணப்ப குறிப்பு எண் (ARN)',
    dob_label: 'பிறந்த தேதி (DD/MM/YYYY)',
    btn_track: 'நிலையை அறியவும்',
    timeline_title: 'விண்ணப்ப முன்னேற்ற காலவரிசை',
    current_status: 'தற்போதைய நிலை:',
    applicant_details: 'விண்ணப்பதாரர் விவரங்கள்',
    appointment_details: 'முன்பதிவு விவரங்கள்',

    // PSK Availability
    psk_title: 'PSK முன்பதிவு இருப்பு விவரம்',
    psk_subtitle: 'பாஸ்போர்ட் சேவை மையங்களில் நிகழ்நேர முன்பதிவு இடங்களை அறியவும்.',
    select_rpo_label: 'பாஸ்போர்ட் அலுவலகத்தைத் (RPO) தேர்ந்தெடுக்கவும்',
    normal_quota: 'சாதாரண ஒதுக்கீடு',
    tatkaal_quota: 'தட்கல் ஒதுக்கீடு',
    earliest_date: 'மிக அருகிலுள்ள தேதி',
    total_slots: 'கிடைக்கும் இடங்கள்',

    // Document Advisor
    doc_advisor_title: 'பாஸ்போர்ட் ஆவண ஆலோசகர்',
    doc_advisor_subtitle: 'உங்கள் விண்ணப்பத்திற்குத் தேவையான ஆவணங்களைக் கண்டறியவும்.',
    service_type: 'சேவை வகை',
    applicant_age_group: 'வயதுப் பிரிவு',
    required_documents: 'கட்டாயத் தேவையான ஆவணங்கள்',
    proof_dob: 'பிறந்த தேதி சான்று',
    proof_address: 'முகவரி சான்று',
    non_ecr_proof: 'Non-ECR சான்று',

    // Fee Calculator
    fee_calc_title: 'அதிகாரப்பூர்வ கட்டணக் கணக்கீடு',
    fee_calc_subtitle: 'சாதாரண மற்றும் தட்கல் சேவைகளுக்கான துல்லியமான கட்டணத்தைக் கணக்கிடவும்.',
    calc_service_type: 'விண்ணப்ப வகை',
    calc_age_category: 'விண்ணப்பதாரர் பிரிவு',
    calc_booklet_pages: 'புத்தக பக்கங்கள்',
    calc_scheme: 'திட்டம்',
    total_fee_payable: 'மொத்த அரசு கட்டணம்:',

    // Notifications
    notif_heading: 'அறிவிப்புகள் & பதிவுகள்',
    notif_subheading: 'பாஸ்போர்ட் செயலாக்கத்தின் போது அனுப்பப்படும் அறிவிப்புகள்.',
    unread_badge: 'படிக்காத எச்சரிக்கைகள்',
    dispatch_type: 'அனுப்பும் முறை',
    sent_to: 'பெறுநர்:',

    // Auth Barrier
    auth_barrier_heading: 'அங்கீகாரம் தேவை',
    auth_barrier_login_btn: 'உள்நுழையவும்',
    auth_barrier_reg_btn: 'புதிய கணக்கை உருவாக்கவும்',

    // Auth Modal
    modal_login_tab: 'பயனர் உள்நுழைவு',
    modal_reg_tab: 'புதிய பதிவு',
    login_id_label: 'உள்நுழைவு ஐடி / மின்னஞ்சல்',
    password_label: 'கடவுச்சொல்',
    btn_login_submit: 'உள்நுழையவும்',
    btn_reg_submit: 'பதிவு செய்யவும்',
    given_name: 'பெயர் (முதல் + நடு)',
    surname: 'குடும்பப் பெயர் (கடைசி பெயர்)',
    mobile_num: 'கைபேசி எண்',
    passport_office: 'பாஸ்போர்ட் அலுவலகம் (RPO)',

    // Footer
    footer_mea_desc: 'தூதரக, பாஸ்போர்ட் மற்றும் விசா பிரிவு, வெளியுறவு அமைச்சகம், இந்திய அரசு.',
    iso_certified: 'ISO 9001:2015 சான்றளிக்கப்பட்ட போர்டல்',
    essential_services: 'முக்கிய சேவைகள்',
    important_portals: 'முக்கிய போர்ட்டல்கள்',
    national_support: 'தேசிய ஆதரவு',
    toll_free_label: 'கட்டணமில்லா அழைப்பு மையம்:',
    all_rights_reserved: '© 2026 பாஸ்போர்ட் சேவா போர்டல், வெளியுறவு அமைச்சகம், இந்திய அரசு. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',
    accessibility_statement: 'அணுகல்தன்மை அறிக்கை',
    privacy_policy: 'தனியுரிமைக் கொள்கை',
    terms_of_use: 'பயன்பாட்டு விதிமுறைகள்',
  },

  MR: {
    // Top Bar
    gov_india: 'भारत सरकार | Government of India',
    mea: 'परराष्ट्र मंत्रालय | Ministry of External Affairs',
    adjust_text_size: 'मजकूराचा आकार बदला (सुलभता)',
    decrease_font: 'लहान आकार (A-)',
    standard_font: 'सामान्य आकार (A)',
    increase_font: 'मोठा आकार (A+)',

    // Header Branding & Navigation
    portal_name: 'पासपोर्ट सेवा',
    portal_tag: 'पोर्टल २.०',
    portal_subtext: 'परराष्ट्र मंत्रालय • भारत सरकार',
    nav_home: 'मुख्यपृष्ठ / डॅशबोर्ड',
    nav_apply: 'पासपोर्ट अर्ज',
    nav_track: 'स्थिती ट्रॅक करा',
    nav_specimen: 'नमुना ई-पासपोर्ट',
    nav_appointments: 'पीएसके उपलब्धता',
    nav_doc_advisor: 'कागदपत्र सल्लागार',
    nav_fee_calc: 'शुल्क गणक',
    nav_notifications: 'सूचना',

    // Header Auth
    existing_user_login: 'वापरकर्ता लॉगिन',
    new_user_reg: 'नवीन नोंदणी',
    verified: 'सत्यापित',
    logout: 'लॉग आउट',

    // Local Storage Banner
    local_storage_title: 'स्थानिक संचयन सक्रिय:',
    local_storage_desc: 'सर्व नोंदणी माहिती आणि पासपोर्ट रेकॉर्ड तुमच्या डिव्हाइसवर स्थानिक पातळीवर सुरक्षित आहेत.',
    manage_local_db: 'डेटाबेस व्यवस्थापित करा (बॅकअप / आयात)',

    // Hero Section
    official_portal_badge: 'अधिकृत पोर्टल • परराष्ट्र मंत्रालय',
    welcome_title: 'पासपोर्ट सेवा पोर्टलवर आपले स्वागत आहे',
    welcome_desc: 'नवीन किंवा नूतनीकरण पासपोर्टसाठी अर्ज करा, ५००+ पीएसकेवर अपॉइंटमेंट बुक करा आणि आपला ई-पासपोर्ट डाउनलोड करा.',
    btn_register_hero: 'नवीन वापरकर्ता नोंदणी',
    btn_login_hero: 'वापरकर्ता लॉगिन',

    // Gateway Cards
    gateway_title: 'नागरी सेवा प्रवेशद्वार',
    card1_title: 'नवीन वापरकर्ता नोंदणी',
    card1_desc: 'नवीन किंवा पुन्हा जारी पासपोर्टसाठी अर्ज करण्यासाठी आपल्या स्थानिक पासपोर्ट कार्यालयात नोंदणी करा.',
    card1_btn: 'आता नोंदणी करा',
    card2_title: 'विद्यमान वापरकर्ता लॉगिन',
    card2_desc: 'फॉर्म भरण्यासाठी आणि सक्रिय अर्ज पाहण्यासाठी लॉगिन करा.',
    card2_btn: 'खात्यात लॉगिन करा',
    card3_title: 'अर्जाची स्थिती ट्रॅक करा',
    card3_desc: 'रिअल-टाइम प्रक्रिया, पोलीस पडताळणी आणि स्पीड पोस्ट वितरण स्थिती तपासा.',
    card3_btn: 'ARN द्वारे ट्रॅक करा',
    card4_title: 'अपॉइंटमेंट उपलब्धता',
    card4_desc: 'जवळच्या पीएसके केंद्रांवर उपलब्ध अपॉइंटमेंट स्लॉट तपासा.',
    card4_btn: 'उपलब्ध तारखा पहा',

    // Quick Utilities
    quick_tools_title: 'नागरी त्वरित सुविधा',
    tool_doc_title: 'कागदपत्र सल्लागार',
    tool_doc_desc: 'आपल्या अर्जासाठी आवश्यक कागदपत्रे जाणून घ्या.',
    tool_fee_title: 'शुल्क गणक',
    tool_fee_desc: 'अचूक सरकारी शुल्काची गणना करा.',
    tool_psk_title: 'पीएसके लोकेटर',
    tool_psk_desc: 'जवळचे केंद्र शोधा.',
    tool_notif_title: 'सूचना',
    tool_notif_desc: 'एसएमएस आणि ईमेल प्रेषण नोंदी पहा.',

    // Citizen Dashboard
    my_dashboard: 'नागरी सेवा डॅशबोर्ड',
    welcome_back: 'स्वागत आहे,',
    registered_rpo: 'नोंदणीकृत आरपीओ:',
    my_applications: 'तुमचे पासपोर्ट अर्ज',
    no_applications: 'कोणतेही पासपोर्ट अर्ज आढळले नाहीत.',
    apply_new_btn: 'नवीन / नूतनीकरण पासपोर्ट अर्ज करा',
    download_pdf: 'पासपोर्ट पीडीएफ डाउनलोड करा',
    download_receipt: 'अपॉइंटमेंट पावती',
    view_specimen: 'ई-पासपोर्ट पहा',
    status_submitted: 'अर्ज यशस्वीरीत्या सादर केला',
    status_fee_paid: 'शुल्क भरणा सत्यापित',
    status_appt_booked: 'अपॉइंटमेंट पुष्टी झाली',
    status_psk_visited: 'बायोमेट्रिक्स नोंदवले गेले',
    status_police_inq: 'पोलीस पडताळणी सुरू आहे',
    status_police_clear: 'पोलीस क्लिअरन्स मंजूर',
    status_printing: 'पासपोर्ट मुद्रित झाला',
    status_dispatched: 'स्पीड पोस्टद्वारे पाठवला',

    // Track Application
    track_heading: 'पासपोर्ट अर्जाची स्थिती ट्रॅक करा',
    track_subheading: 'थेट स्थिती पाहण्यासाठी आपला १५-अंकी ARN आणि जन्मतारीख प्रविष्ट करा.',
    arn_label: 'अर्ज संदर्भ क्रमांक (ARN)',
    dob_label: 'जन्मतारीख (DD/MM/YYYY)',
    btn_track: 'स्थिती ट्रॅक करा',
    timeline_title: 'अर्ज प्रगतीची कालमर्यादा',
    current_status: 'सध्याची स्थिती:',
    applicant_details: 'अर्जदाराचा तपशील',
    appointment_details: 'अपॉइंटमेंट तपशील',

    // PSK Availability
    psk_title: 'पीएसके अपॉइंटमेंट स्लॉट उपलब्धता',
    psk_subtitle: 'पासपोर्ट सेवा केंद्रांवर रिअल-टाइम स्लॉट उपलब्धता तपासा.',
    select_rpo_label: 'पासपोर्ट कार्यालय (RPO) निवडा',
    normal_quota: 'सामान्य कोटा',
    tatkaal_quota: 'तत्काळ कोटा',
    earliest_date: 'जवळची उपलब्ध तारीख',
    total_slots: 'उपलब्ध स्लॉट',

    // Document Advisor
    doc_advisor_title: 'पासपोर्ट कागदपत्र सल्लागार',
    doc_advisor_subtitle: 'आपल्या वर्गवारीनुसार आवश्यक अचूक कागदपत्रे शोधा.',
    service_type: 'सेवेचा प्रकार',
    applicant_age_group: 'वयोगट',
    required_documents: 'अनिवार्य कागदपत्रे',
    proof_dob: 'जन्मतारखेचा पुरावा',
    proof_address: 'सध्याच्या पत्त्याचा पुरावा',
    non_ecr_proof: 'Non-ECR पुरावा',

    // Fee Calculator
    fee_calc_title: 'अधिकृत पासपोर्ट शुल्क गणक',
    fee_calc_subtitle: 'सामान्य आणि तत्काळ सेवांसाठी अचूक सरकारी शुल्क जाणून घ्या.',
    calc_service_type: 'अर्जाचा प्रकार',
    calc_age_category: 'अर्जदार श्रेणी',
    calc_booklet_pages: 'पुस्तिका पृष्ठे',
    calc_scheme: 'योजना',
    total_fee_payable: 'एकूण देय सरकारी शुल्क:',

    // Notifications
    notif_heading: 'सूचना आणि प्रेषण नोंदी',
    notif_subheading: 'पासपोर्ट प्रक्रियेदरम्यान स्वयंचलित सूचना आणि ईमेल अलर्ट.',
    unread_badge: 'न वाचलेल्या सूचना',
    dispatch_type: 'प्रेषण पद्धत',
    sent_to: 'प्राप्तकर्ता:',

    // Auth Barrier
    auth_barrier_heading: 'प्रमाणीकरण आवश्यक आहे',
    auth_barrier_login_btn: 'विद्यमान खात्यासह लॉगिन करा',
    auth_barrier_reg_btn: 'नवीन खाते नोंदणी करा',

    // Auth Modal
    modal_login_tab: 'नागरी लॉगिन',
    modal_reg_tab: 'नवीन नोंदणी',
    login_id_label: 'लॉगिन आयडी / ईमेल',
    password_label: 'पासवर्ड',
    btn_login_submit: 'लॉगिन करा',
    btn_reg_submit: 'नोंदणी करा',
    given_name: 'नाव (पहिले + मधले)',
    surname: 'आडनाव (शेवटचे नाव)',
    mobile_num: 'मोबाईल नंबर',
    passport_office: 'पासपोर्ट कार्यालय (RPO)',

    // Footer
    footer_mea_desc: 'कॉन्सुलर, पासपोर्ट आणि व्हिसा विभाग, परराष्ट्र मंत्रालय, भारत सरकार.',
    iso_certified: 'ISO 9001:2015 प्रमाणित पोर्टल',
    essential_services: 'आवश्यक सेवा',
    important_portals: 'महत्त्वाचे पोर्टल',
    national_support: 'राष्ट्रीय सहाय्य',
    toll_free_label: 'टोल-फ्री कॉल सेंटर:',
    all_rights_reserved: '© २०२६ पासपोर्ट सेवा पोर्टल, परराष्ट्र मंत्रालय, भारत सरकार. सर्व हक्क राखीव.',
    accessibility_statement: 'सुलभता विधान',
    privacy_policy: 'गोपनीयता धोरण',
    terms_of_use: 'वापराच्या अटी',
  },

  GU: {
    // Top Bar
    gov_india: 'ભારત સરકાર | Government of India',
    mea: 'વિદેશ મંત્રાલય | Ministry of External Affairs',
    adjust_text_size: 'ટેક્સ્ટનું કદ બદલો (સુલભતા)',
    decrease_font: 'નાનું કદ (A-)',
    standard_font: 'સામાન્ય કદ (A)',
    increase_font: 'મોટું કદ (A+)',

    // Header Branding & Navigation
    portal_name: 'પાસપોર્ટ સેવા',
    portal_tag: 'પોર્ટલ 2.0',
    portal_subtext: 'વિદેશ મંત્રાલય • ભારત સરકાર',
    nav_home: 'હોમ / ડેશબોર્ડ',
    nav_apply: 'પાસપોર્ટ અરજી',
    nav_track: 'સ્થિતિ ટ્રેક કરો',
    nav_specimen: 'નમૂના ઈ-પાસપોર્ટ',
    nav_appointments: 'PSK ઉપલબ્ધતા',
    nav_doc_advisor: 'દસ્તાવેજ સલાહકાર',
    nav_fee_calc: 'ફી કેલ્ક્યુલેટર',
    nav_notifications: 'સૂચનાઓ',

    // Header Auth
    existing_user_login: 'હાલના વપરાશકર્તા લૉગિન',
    new_user_reg: 'નવા વપરાશકર્તા નોંધણી',
    verified: 'ચકાસાયેલ',
    logout: 'પાસપોર્ટ સેવામાંથી લૉગ આઉટ કરો',

    // Local Storage Banner
    local_storage_title: 'સ્થાનિક કમ્પ્યુટર સંગ્રહ સક્રિય:',
    local_storage_desc: 'બધા નોંધણી ઓળખપત્રો અને પાસપોર્ટ રેકોર્ડ તમારા ઉપકરણ પર સ્થાનિક રીતે સંગ્રહિત છે.',
    manage_local_db: 'સ્થાનિક ડેટાબેઝ મેનેજ કરો (બેકઅપ / આયાત)',

    // Hero Section
    official_portal_badge: 'સત્તાવાર પોર્ટલ • વિદેશ મંત્રાલય',
    welcome_title: 'પાસપોર્ટ સેવા પોર્ટલ પર આપનું સ્વાગત છે',
    welcome_desc: 'નવા અથવા રિન્યુઅલ પાસપોર્ટ માટે અરજી કરો, ૫૦૦+ PSK અને POPSK પર એપોઇન્ટમેન્ટ બુક કરો, રીઅલ-ટાઇમ પોલીસ વેરિફિકેશન ટ્રેક કરો અને તમારો ઈ-પાસપોર્ટ નમૂનો ડાઉનલોડ કરો.',
    btn_register_hero: 'નવા વપરાશકર્તા નોંધણી',
    btn_login_hero: 'હાલના વપરાશકર્તા લૉગિન',

    // Gateway Cards
    gateway_title: 'નાગરિક સેવા ગેટવે',
    card1_title: 'નવા વપરાશકર્તા નોંધણી',
    card1_desc: 'નવા અથવા ફરીથી ઇશ્યૂ થતા પાસપોર્ટ માટે અરજી કરવા તમારા સ્થાનિક પાસપોર્ટ કાર્યાલય (RPO) સાથે નોંધણી કરો.',
    card1_btn: 'હમણાં નોંધણી કરો',
    card2_title: 'હાલના વપરાશકર્તા લૉગિન',
    card2_desc: 'ફોર્મ ભરવા, સક્રિય અરજીઓ જોવા અને એપોઇન્ટમેન્ટ શેડ્યૂલ કરવા માટે તમારા ઓળખપત્રો સાથે લૉગિન કરો.',
    card2_btn: 'ખાતામાં લૉગિન કરો',
    card3_title: 'અરજીની સ્થિતિ ટ્રેક કરો',
    card3_desc: 'રીઅલ-ટાઇમ પ્રોસેસિંગ, પોલીસ વેરિફિકેશન ડિસ્પેચ અને સ્પીડ પોસ્ટ ડિલિવરી સ્થિતિ તપાસો.',
    card3_btn: 'ARN દ્વારા ટ્રેક કરો',
    card4_title: 'એપોઇન્ટમેન્ટ ઉપલબ્ધતા',
    card4_desc: 'સમગ્ર ભારતમાં PSK અને પોસ્ટ ઑફિસ પાસપોર્ટ સેવા કેન્દ્રો પર ઉપલબ્ધ એપોઇન્ટમેન્ટ સ્લોટ તપાસો.',
    card4_btn: 'ઉપલબ્ધ તારીખો જુઓ',

    // Quick Utilities
    quick_tools_title: 'નાગરિક ઝડપી સુવિધાઓ',
    tool_doc_title: 'દસ્તાવેજ સલાહકાર',
    tool_doc_desc: 'તમારા અરજીના પ્રકાર માટે જરૂરી ચોક્કસ દસ્તાવેજો જાણો.',
    tool_fee_title: 'ફી કેલ્ક્યુલેટર',
    tool_fee_desc: 'સામાન્ય અને તત્કાલ સેવાઓ માટે ચોક્કસ સરકારી ફીની ગણતરી કરો.',
    tool_psk_title: 'PSK લોકેટર',
    tool_psk_desc: 'તમામ ભારતીય રાજ્યોમાં નજીકનું કેન્દ્ર શોધો.',
    tool_notif_title: 'સૂચનાઓ',
    tool_notif_desc: 'સ્વચાલિત SMS અને ઇમેઇલ મોકલવાના લૉગ્સ જુઓ.',

    // Citizen Dashboard
    my_dashboard: 'નાગરિક સેવા ડેશબોર્ડ',
    welcome_back: 'પુનઃ સ્વાગત છે,',
    registered_rpo: 'નોંધાયેલ RPO:',
    my_applications: 'મારી સબમિટ કરેલી પાસપોર્ટ અરજીઓ',
    no_applications: 'આ ખાતા હેઠળ કોઈ પાસપોર્ટ અરજી મળી નથી.',
    apply_new_btn: 'નવા / રિન્યુઅલ પાસપોર્ટ માટે અરજી કરો',
    download_pdf: 'પાસપોર્ટ PDF ડાઉનલોડ કરો',
    download_receipt: 'એપોઇન્ટમેન્ટ પહોંચ',
    view_specimen: 'ઈ-પાસપોર્ટ જુઓ',
    status_submitted: 'અરજી સફળતાપૂર્વક સબમિટ થઈ',
    status_fee_paid: 'ફી ચૂકવણી ચકાસાયેલ',
    status_appt_booked: 'એપોઇન્ટમેન્ટ કન્ફર્મ થઈ',
    status_psk_visited: 'PSK પર બાયોમેટ્રિક્સ કેપ્ચર થયા',
    status_police_inq: 'પોલીસ વેરિફિકેશન ચાલુ છે',
    status_police_clear: 'પોલીસ ક્લિયરન્સ મંજૂર',
    status_printing: 'પાસપોર્ટ પ્રિન્ટ અને ચિપ એન્કોડ થઈ',
    status_dispatched: 'સ્પીડ પોસ્ટ દ્વારા રવાના કરાયો',

    // Track Application
    track_heading: 'પાસપોર્ટ અરજીની સ્થિતિ ટ્રેક કરો',
    track_subheading: 'લાઇવ સ્થિતિ જોવા માટે તમારો ૧૫-અંકનો ARN અને જન્મ તારીખ દાખલ કરો.',
    arn_label: 'અરજી સંદર્ભ નંબર (ARN)',
    dob_label: 'જન્મ તારીખ (DD/MM/YYYY)',
    btn_track: 'અરજી સ્થિતિ ટ્રેક કરો',
    timeline_title: 'અરજી પ્રગતિ સમયરેખા',
    current_status: 'વર્તમાન સ્થિતિ:',
    applicant_details: 'અરજદારની વિગતો',
    appointment_details: 'એપોઇન્ટમેન્ટ વિગતો',

    // PSK Availability
    psk_title: 'PSK એપોઇન્ટમેન્ટ સ્લોટ ઉપલબ્ધતા',
    psk_subtitle: 'પાસપોર્ટ સેવા કેન્દ્રો (PSK) અને પોસ્ટ ઑફિસ PSK (POPSK) પર રીઅલ-ટાઇમ સ્લોટ ઉપલબ્ધતા તપાસો.',
    select_rpo_label: 'પાસપોર્ટ કાર્યાલય (RPO) પસંદ કરો',
    normal_quota: 'સામાન્ય ક્વોટા',
    tatkaal_quota: 'તત્કાલ ક્વોટા',
    earliest_date: 'સૌથી વહેલી ઉપલબ્ધ તારીખ',
    total_slots: 'ઉપલબ્ધ સ્લોટ',

    // Document Advisor
    doc_advisor_title: 'પાસપોર્ટ દસ્તાવેજ સલાહકાર',
    doc_advisor_subtitle: 'તમારી ઉંમર, અરજી પ્રકાર અને વ્યવસાય મુજબ જરૂરી ચોક્કસ દસ્તાવેજો શોધો.',
    service_type: 'જરૂરી સેવા',
    applicant_age_group: 'ઉંમર શ્રેણી',
    required_documents: 'જરૂરી ફરજિયાત દસ્તાવેજો',
    proof_dob: 'જન્મ તારીખનો પુરાવો',
    proof_address: 'વર્તમાન સરનામાનો પુરાવો',
    non_ecr_proof: 'Non-ECR કેટેગરી માટે પુરાવો',

    // Fee Calculator
    fee_calc_title: 'સત્તાવાર પાસપોર્ટ ફી કેલ્ક્યુલેટર',
    fee_calc_subtitle: 'સામાન્ય, તત્કાલ, સગીર અને જમ્બો બુકલેટ અરજીઓ માટે ચોક્કસ સરકારી ફીની ગણતરી કરો.',
    calc_service_type: 'અરજીનો પ્રકાર',
    calc_age_category: 'અરજદાર શ્રેણી',
    calc_booklet_pages: 'બુકલેટ કદ (પૃષ્ઠો)',
    calc_scheme: 'અરજી યોજના',
    total_fee_payable: 'કુલ ચૂકવવાપાત્ર સરકારી ફી:',

    // Notifications
    notif_heading: 'સૂચનાઓ અને ડિસ્પેચ લૉગ્સ',
    notif_subheading: 'તમારી પાસપોર્ટ અરજી પ્રોસેસિંગના વિવિધ તબક્કાઓમાંથી આગળ વધે તેમ રીઅલ-ટાઇમ અપડેટ્સ અને સ્વચાલિત સૂચનાઓ.',
    unread_badge: 'ન વાંચેલી ચેતવણીઓ',
    dispatch_type: 'ડિસ્પેચ પદ્ધતિ',
    sent_to: 'પ્રાપ્તકર્તા:',

    // Auth Barrier
    auth_barrier_heading: 'પ્રમાણીકરણ આવશ્યક છે',
    auth_barrier_login_btn: 'હાલના ખાતા સાથે લૉગિન કરો',
    auth_barrier_reg_btn: 'નવું નાગરિક ખાતું નોંધણી કરો',

    // Auth Modal
    modal_login_tab: 'નાગરિક લૉગિન',
    modal_reg_tab: 'નવા વપરાશકર્તા નોંધણી',
    login_id_label: 'લૉગિન આઈડી / ઇમેઇલ સરનામું',
    password_label: 'પાસવર્ડ',
    btn_login_submit: 'નાગરિક પોર્ટલમાં લૉગિન કરો',
    btn_reg_submit: 'નોંધણી કરો અને નાગરિક પ્રોફાઇલ બનાવો',
    given_name: 'આપેલ નામ (પ્રથમ + મધ્યમ)',
    surname: 'અટક (છેલ્લું નામ)',
    mobile_num: 'મોબાઇલ નંબર',
    passport_office: 'પાસપોર્ટ કાર્યાલય (RPO)',

    // Footer
    footer_mea_desc: 'કોન્સ્યુલર, પાસપોર્ટ અને વિઝા (CPV) વિભાગ, વિદેશ મંત્રાલય, ભારત સરકાર.',
    iso_certified: 'ISO 9001:2015 પ્રમાણિત પોર્ટલ',
    essential_services: 'આવશ્યક સેવાઓ',
    important_portals: 'મહત્વપૂર્ણ પોર્ટલ',
    national_support: 'રાષ્ટ્રીય સહાય',
    toll_free_label: 'ટોલ-ફ્રી કોલ સેન્ટર:',
    all_rights_reserved: '© ૨૦૨૬ પાસપોર્ટ સેવા પોર્ટલ, વિદેશ મંત્રાલય, ભારત સરકાર. સર્વ હક અનામત.',
    accessibility_statement: 'સુલભતા નિવેદન',
    privacy_policy: 'ગોપનીયતા નીતિ',
    terms_of_use: 'વપરાશની શરતો',
  },
};

const LanguageContext = createContext<LanguageContextType>({
  language: 'EN',
  setLanguage: () => {},
  t: (key: string, fallback?: string) => fallback || key,
});

export const LanguageProvider: React.FC<{
  children: ReactNode;
  initialLanguage?: LanguageCode;
}> = ({ children, initialLanguage }) => {
  const [language, setLanguageState] = useState<LanguageCode>(() => {
    if (initialLanguage) return initialLanguage;
    try {
      const saved = localStorage.getItem('passport_seva_language');
      if (saved && (saved === 'EN' || saved === 'HI' || saved === 'BN' || saved === 'TA' || saved === 'MR' || saved === 'GU')) {
        return saved as LanguageCode;
      }
    } catch {
      // ignore
    }
    return 'EN';
  });

  const setLanguage = (lang: LanguageCode) => {
    setLanguageState(lang);
    try {
      localStorage.setItem('passport_seva_language', lang);
    } catch {
      // ignore
    }
  };

  const t = (key: string, fallback?: string): string => {
    const langDict = translations[language] || translations.EN;
    if (langDict && langDict[key]) {
      return langDict[key];
    }
    const defaultDict = translations.EN;
    if (defaultDict && defaultDict[key]) {
      return defaultDict[key];
    }
    return fallback || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
