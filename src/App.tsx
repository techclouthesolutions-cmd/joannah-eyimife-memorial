import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowDown, ArrowRight, CalendarDays, Camera, ChevronDown, Heart,
  Menu, Navigation, Quote, Share2, X, Send, ShieldCheck, LogIn, LogOut, Eye, EyeOff
} from "lucide-react";
import { supabase } from "./lib/supabase";

const gallery = [
  { title: "A life beautifully lived", note: "Portraits and treasured moments", image: "/images/8.jpg" },
  { title: "Family and togetherness", note: "The people who made every moment special", image: "/images/6.jpg" },
  { title: "Joy in every season", note: "Celebrations, laughter and lasting memories", image: "/images/11.JPG" },
  { title: "A legacy of love", note: "Memories that will live on", image: "/images/3.jpg" },
];

const moreGallery = [
  { title: "Precious moments", note: "A lifetime of memories", image: "/images/5.jpg" },
  { title: "Family bonds", note: "Together through the years", image: "/images/4.png" },
  { title: "A treasured smile", note: "Moments to hold close", image: "/images/bgimage.png" },
  { title: "Love that remains", note: "Her memory lives on", image: "/images/13.jpg" },
  { title: "Mama and Children", note: "Her memory lives on", image: "/images/12.png" },
  { title: "Mama in Jerusalem", note: "Prayer is key for her", image: "/images/9.jpg" },
];

const storyImages = [
  { src: "/images/image1.jpeg", alt: "Joannah Eyimife portrait" },
  { src: "/images/12.jpg", alt: "Joannah Eyimife smiling" },
  { src: "/images/10.jpg", alt: "Joannah Eyimife with loved ones" },
  { src: "/images/1.png", alt: "A treasured memory of Joannah Eyimife" },
];

const burialArrangements = [
  {
    date: "Wednesday, January 27, 2027",
    activity: "Free Medical Outreach",
    time: "8am",
    location: "Immanuel Anglican Primary School After Best Way Hotel Kajola Kabba Kogi State",
    directions: "https://maps.app.goo.gl/HHGyeMfmaQX81J8B6",
  },
  {
    date: "Wednesday, January 27, 2027",
    activity: "Music Concert and Crusade",
    time: "5pm",
    location: "Immanuel Anglican Primary School After Best Way Hotel Kajola Kabba Kogi State",
    directions: "https://maps.app.goo.gl/HHGyeMfmaQX81J8B6",
  },
  {
    date: "Thursday, January 28, 2027",
    activity: "Christian Wake Keep",
    time: "5pm",
    location: "Immanuel Anglican Primary School After Best Way Hotel Kajola Kabba Kogi State",
    directions: "https://maps.app.goo.gl/HHGyeMfmaQX81J8B6",
  },
  {
    date: "Friday, January 29, 2027",
    activity: "Funeral & Thanksgiving Service",
    time: "10am",
    location: "Immanuel Anglican Primary School After Best Way Hotel Kajola Kabba Kogi State",
    directions: "https://maps.app.goo.gl/HHGyeMfmaQX81J8B6",
  },
  {
    date: "Friday, January 29, 2027",
    activity: "Reception",
    time: "After Funeral & Thanksgiving Service ",
    location: "Olonijola/7 Star Event Centre, Obajana Okene Junction Kabba Kogi State",
    directions: "#",
  },
];

const tributes = [
  {
    initials: "BM",
    name: "Mrs Bukola Molu",
    date: "December, 2026",
    message:
      "My lovely Grandma, you lived 100 years of grace, strength, and love. When I lost my father at just 2 years old, you took me as your own child. You carried me, fed me, prayed for me, and covered me with love when life had taken so much from me. You were known for your kindness, your hospitality, and your hard work. In your house, no stranger was a stranger, and no one went hungry. You were my prayer warrior, my teacher, my comfort, my home. You taught me to love God, to love people, and to never give up. You have finished your race. You fought a good fight. You lived well. You loved well. Thank you for raising me like your own daughter. Sleep well, Grandma. Till we meet again in glory. I will always love you. I will never forget you. Rest in Perfect Peace, my dearest Grandma.",
    },
  {
    initials: "AT",
    name: "Agnes Taylor — Nee Kodesoh ",
    date: "November 2026",
    message:
      "Mama rere, I thank the Lord for giving our family a rare gem like you. I am glad we share a lot of beautiful moments. The pictures we took together I will cherish forever. Rest in peace as heaven gained an angel. I pray your legacy remains in our mind as we emulate your good works. Rest in peace as Almighty God preserves your entire roots",
  },
  {
    initials: "OE",
    name: "Oyindamola Eyimife",
    date: "December, 2026",
    message:
      "Mama was truly a woman of wisdom. I remember when I had my first daughter, Dammy, and Mama came around for omugo. She helped me bathe Dammy, introduced me to some traditional foods, and shared so much knowledge with me about caring for my baby and myself as a new mother. Whenever we sat down to talk, she would share stories about her past, her life experiences and words of wisdom. She always found a way to encourage me and teach me valuable lessons about life. Looking back, I realize that those moments were more than just conversations; they were precious lessons I will continue to carry with me. Mama, thank you for your love, kindness, wisdom and the beautiful memories you left behind. You touched lives in ways you may never have fully realized. Continue to rest in the loving arms of God, Mama. Your memories will forever remain in our hearts. ",
  },
  {
    initials: "MO",
    name: "Moropeda",
    date: "Dec 2026",
    message:
      "Grandma was my mother, best friend, teacher and greatest supporter. She raised me with so much love, care and sacrifice, teaching me the values of kindness, responsibility, generosity and patience. I will forever cherish the little things she did for me, from saving food for me while I was in secondary school to trusting me with money and believing in my dreams. I can never forget how excited she was when I finally gained admission into the university. She announced it proudly to everyone, and that moment will always remain special to me. Her love, prayers, encouragement and teachings have shaped the person I am today. I only wish I had more time to share my achievements and beautiful moments with her. If love could bring you back, Grandma, you would live forever. I will forever love you, my precious Grandma.",
  },
  {
    initials: "AS",
    name: "Abosede Segun",
    date: "Dec 2026",
    message:
      "My lovely mother, your death was a shock to be because I never saw it coming, thank you for teaching me to be that strong woman that I am today thank you for the advice thank you for teaching me anger management. You are a great giver, you will even displease yourself to please others. Thank your for all you do mummii. Continue to rest in the bosom of the almighty. Your last born Abosede Segun",
  },
  {
    initials: "MF",
    name: "Molu(Figure)",
    date: "Dec 2026",
    message:
      "Grandma, as we fondly call you, you lived a fulfilled and exemplary life worthy of emulation by all mothers. Despite leaving us at a very good old age, our hearts are heavy at your demise. I deeply appreciate the relationship we shared for the past 23 years. The undiluted love you showered on me and my family cannot be overemphasised. Thank you, Grandma, for the love! Thank you for your kindness to humanity, and to me especially! Thank you for giving me the best gift (Bukola Folashade), which I will forever cherish! Peaceful repose to your soul till resurrection morning. Your great-grandchildren, Ayomide, Omorewo, and Oyinkansola, are saying adieu, Grandma. We love you and will sorely miss you. We will meet at the feet of Jesus Christ our Lord where we part no more.",
  },
  {
    initials: "DE",
    name: "Dayo Eyimife",
    date: "Dec, 2026",
    message:
      "There are some episodes in our lives that words cannot express. You are a gem, and your impact and influence will forever be remembered. Until you could not, you never allowed anyone cook your soup. Because you just had that SPECIAL touch. Every correction was from a place of love, you always had something to GIVE. Mama never plays with anything that has to do with God, church is a must. I celebrate  a life well spent. Forever in our hearts, I LOVE YOU.",
  },
  {
    initials: "JF",
    name: "Mrs Juwon Florence Bakers",
    date: "Dec, 2026",
    message:
      "My grandma was loving, caring, and kind-hearted. She was a giver to a fault, peaceful in spirit, and deeply God-loving.  Though she was my grandma, yet she always called me her grandma—a sweet, funny bond we shared that I will treasure forever. I miss her dearly. Every Sunday visit hasn't remained the same since her passing. If I ever missed a Sunday without visiting her place, I would answer questions of concern— (like; did I offend you, are you trying to abandon me, etc.) that's how much she paid attention, how much she cared. Moomi, you taught us hospitality, you always  made sure we package extra meals for dinner, your home was a home for all. You remained hopeful right up until your passing that you would still walk around again. You never gave up hope, and Faith. That hope, that faith, and hospitality is part of  your legacy I carry with me. Rest well, my dear grandma. You were loved, you are missed, and you will never be forgotten.",
  },
  {
    initials: "DE",
    name: "Dayo Eyimife",
    date: "Dec, 2026",
    message:
      "There are some episodes in our lives that words cannot express. You are a gem, and your impact and influence will forever be remembered. Until you could not, you never allowed anyone cook your soup. Because you just had that SPECIAL touch. Every correction was from a place of love, you always had something to GIVE. Mama never plays with anything that has to do with God, church is a must. I celebrate  a life well spent. Forever in our hearts, I LOVE YOU.",
  },
  {
    initials: "KA",
    name: "Korede Adebayo Bakers",
    date: "Dec, 2026",
    message:
      "You are the best. A role model, a great woman who raised generations of great people. My earliest memories of you were from when I'd come to spend every weekend with you while I was in primary school. I'd leave school in Odolu on Fridays and walk excitedly to Kajola, looking forward to spending the best weekends with you. We'd wake up every morning at five, and the two of us would walk to Emmanuel Anglican Church for morning prayers. Those mornings impacted me spiritually from a young age and helped nurture my love for serving God. Some of my fondest childhood memories were made with you and my cousin, all of us together in that house. When you could no longer leave home, I was there with you. You'd always call me Iyẹla mi o, meaning my grandmother. Funny, isn't it? My grandmother calling me her grandmother! If you don't understand that, it's because your own Grandmother and I come from the same clan (Ilemila). I felt you wanted me to come home before you went to be with the Lord, and I thank God that I did, because I got to be with you throughout. I always told you that I would get married before you left this world, and that you'd carry my child. Well, that didn't happen, but I will name my first daughter after you, Iyẹmi. I love you very much, my beautiful, lovely grandmother. Goodbye, and until we meet again on the other side, in the wonderful presence of the Lord.",
  },
  {
    initials: "MP",
    name: "Mercy Oluwasegun Phillips",
    date: "Dec, 2026",
    message:
      "Ooh my grandma your death came as a shock to me because I still spoke to you on phone when u we’re asking me if I was going to come see you this December i said yes, I will miss your corrections and your advice  and I will miss taking care of you I remember when I saw you august u never wanted me to go back and u said i should come and take pictures with you because it might be the last time I will see you I said God for bid I never knew u saw ur death coming. My best grandma I love you and I will  miss you continue to rest in the bosom of the lord ",
  },
  {
    initials: "EA",
    name: "Esther Adebayo-Akpoobaro",
    date: "Dec, 2026",
    message:
      "My grandma, the disciplinarian, as a child I thought you believed only in tough love. Thank you for for the beautiful memories you gave me as a child in Kaduna, following you to the market very early in the morning, teaching me how to buy and sell at your restaurant, taking care of grandpa, you don't joke with your church attendance and lastly, for showing me as an adult that you had a softer side to you. Thank you for all the prayers, I know your heart desire was to see all your grandchildren succeed and I know God has answered your prayers. I will miss you calling my name in that your own special way, your voice and most importantly, your prayers. Continue to rest in the bosom of the Lord, you have lived a great and long life and your memory is blessed. We will always remember you fondly.",
  },
  {
    initials: "FA",
    name: "Felicia Adenike Adebayo",
    date: "Dec, 2026",
    message:
      "Momi Awope Lotun, words cannot fully express what you mean to me or how much your departure has left a void in my heart. You were more than a mother to me; you were my confidant, my best friend, my twin, and someone I could always turn to, no matter what life brought my way. Thank you for being an amazing mother, for your unconditional love, your care, your sacrifices, and for always being there for me. Thank you for the countless ways you showed up for me and for the love you extended to my children. You didn't just love them; you helped raise them, nurture them, and give them a beautiful part of their childhood. For this, I will forever be grateful. I am particularly grateful for the time I got to spend with you, especially during the period when you needed me the most. The years I spent caring for you, being by your side, sharing moments with you, and making memories together will forever remain some of the most precious moments of my life. I would not trade that time for anything. Though it was not always easy, I am grateful I could be there for you, just as you had always been there for me. Thank you for being my mother. Thank you for being my friend. Thank you for being you. Your love, wisdom, kindness, and the beautiful memories we shared will live on in me and in the generations you helped raise. Rest peacefully, my darling mother, my twin, and my forever confidant. You may be gone from my sight, but you will never be gone from my heart. I love you always, Iye mi.",
  },
   {
    initials: "K",
    name: "Kay",
    date: "Dec, 2026",
    message:
      "You were not just a grandmother to me; you were a mother. Sometimes, your eye contact alone communicated more than a thousand words. My childhood friends were also your children, and your home was a place of love and belonging. Waking me up as early as 5:00 a.m. for morning service planted a seed in me that has stayed with me till today. No matter the situation, I still find myself waking up around that time. You taught me how to cook, the importance of neatness, how to preserve during times of abundance, and why it is important to always have an extra meal for unexpected visitors. You taught me contentment and that a good name is worth more than silver and gold. Above all, you taught me the values that have shaped me into the good manager I am today. I could go on and on because I spent so much time with you, especially during the years when you were still very active. Those moments, lessons and memories will forever remain a part of me. Thank you for the life lessons, Mommi. Your impact on my life will never be forgotten.",
  },
  {
    initials: "LE",
    name: "Lois Eyimife",
    date: "Dec, 2026",
    message:
      "Dear Mama, you were a mother indeed. Your love is something worth emulating, your impact on everyone you came across cannot be over emphasized. Rest in Peace.",
  },
  {
    initials: "RA",
    name: "Remilekun Adeleye",
    date: "Dec, 2026",
    message:
      "I want to sincerely thank God for the beautiful life of Mama. Mama was such a loving, caring and compassionate woman, a true lover of people whose kindness touched many lives. Thank you, Ma, for your immense kindness and love towards me, our late mother, my siblings and my immediate family. Your generosity and thoughtfulness will forever remain in our hearts. Your love and kindness made it possible for my husband's family to stay in your home when they came to Kabba for our marriage. Though their stay was for a short period, they have never forgotten the warmth, care and beautiful memories they experienced in your home. I sincerely appreciate that wonderful gesture. It speaks volumes about the beautiful heart you had and the love you showed to everyone around you. Mama, we love you, but Jesus loves you more. Your kindness and beautiful memories will forever remain with us. May your gentle soul continue to rest in the perfect peace of the Lord. ",
  },
  {
    initials: "TE",
    name: "Toroti Eyimife",
    date: "Dec, 2026",
    message:
      "It is quite difficult to put into words what you mean to me, especially because I never really got the chance to know you the way I wish I had. We shared a family, a bloodline and a bond that I sometimes wish I had understood better. You had your own way of speaking yoruba, which I later found out it was our dialect and I was just the one that didn't understand it and sadly, that created a language barrier between us. Sometimes, I found it difficult to understand you, and perhaps that made it harder for us to connect the way a grandmother and grandchild should. But even though I couldn't always understand your words, I wish I had known more about the stories behind them, the experiences that shaped you, and the love you carried in your heart, we would often call and you would pray for me and I would always respond to Okun ma or Amin. Although we may not have shared countless conversations or the closest bond, you will always hold a special place in my heart. You are part of where I come from, and that is something I will always cherish. If there is one thing I wish I could change, it would be having more time to understand you, to hear your voice and to connect with you beyond the language we struggled to share. Grandma, I may not have known you as deeply as I would have loved to, but I will always wish I had. You are a part of me, a part of my roots and a part of the story that made me who I am. Rest peacefully, Grandma. Though our words may not have always met, you will always have a place in my heart.",
  },
  {
    initials: "FE",
    name: "Flora F. Eyimife",
    date: "Dec, 2026",
    message:
      "Dearly beloved mum,  an epitome of love, a rare gem, our sweetheart and support system. Words will fail me to begin to describe how loving and amazing you were to us and especially to me. Your expression of genuine concern and care for us is second to none. You accepted me as your beloved daughter the moment you set your eyes on me about 30 years ago. You loved and cherished me unconditionally and always defended me in every way. Your beautiful contenance will be greatly missed by me and all the lives you have touched with your tender loving care. If I could recall, for over 20year, I never bought palm oil or dry pepper, locust beans and dry fish. You made sure I never lacked anything you could send from home. Mum, you represented the mother inlaw every woman ever wish for. I still remember our heart to heart discussions that birth desires long wished for. An uncommon relationship built on trust and ingenuity. Oh, how I wish we had more time together. Just when I thought we could finally spend some good time together again, death snatched you away from us. I consider myself most blessed among women. All glory to God for His faithfulness. Talking about the daily rain of prayer over us and our children, I can categorically say that this gesture contributed to building us up. The efficacy of your prayers over us lives on despite your absence from this side of eternity. The relics of your legacy  of love and prayers will be forever imprinted in our hearts.   Love you dearly mum. Till we meet to part no more, may your soul rest in perfect peace. Sun re o mama mi owon. ",
  },
  {
    initials: "DE",
    name: "Eyimife Damilola",
    date: "Dec, 2026",
    message:
     "It still feels unreal that you're gone. Although we didn't get to create as many memories as I would have loved, the little moments we shared will always hold a special place in my heart. I'll forever cherish our phone calls, your love, and how you always made sure to ask about my well-being. You may be gone, but the memories I have of you will remain with me. Rest well, Grandma. You will be missed."
    },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showAllTributes, setShowAllTributes] = useState(false);
  const [copied, setCopied] = useState(false);
  const [biographyOpen, setBiographyOpen] = useState(false);
  const [showMorePhotos, setShowMorePhotos] = useState(false);
  const [activeStoryImage, setActiveStoryImage] = useState(0);
  const [publishedTributes, setPublishedTributes] = useState<Array<{ id: string; author_name: string; message: string; submitted_at: string }>>([]);
  const [tributeName, setTributeName] = useState("");
  const [tributeMessage, setTributeMessage] = useState("");
  const [tributeSubmitting, setTributeSubmitting] = useState(false);
  const [tributeFeedback, setTributeFeedback] = useState("");
  const [adminPanelOpen, setAdminPanelOpen] = useState(false);
  const [adminEmail, setAdminEmail] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [adminPasswordVisible, setAdminPasswordVisible] = useState(false);
  const [adminUser, setAdminUser] = useState(false);
  const [adminLoading, setAdminLoading] = useState(false);
  const [adminFeedback, setAdminFeedback] = useState("");
  const [adminTributes, setAdminTributes] = useState<Array<{ id: string; author_name: string; message: string; status: string; submitted_at: string }>>([]);
  const [editingTributeId, setEditingTributeId] = useState<string | null>(null);
  const [editingAuthorName, setEditingAuthorName] = useState("");
  const [editingMessage, setEditingMessage] = useState("");
  const [savingTributeEdit, setSavingTributeEdit] = useState(false);

  useEffect(() => {
    const loadPublishedTributes = async () => {
      const { data, error } = await supabase
        .from("memorial_tributes")
        .select("id, author_name, message, submitted_at")
        .eq("status", "published")
        .order("published_at", { ascending: false });
      if (!error && data) setPublishedTributes(data);
    };
    void loadPublishedTributes();
  }, []);

  useEffect(() => {
    // Preload every portrait so the next photograph is ready before it fades in.
    storyImages.forEach((photo) => {
      const image = new Image();
      image.src = photo.src;
    });

    const slideshow = window.setInterval(() => {
      setActiveStoryImage((current) => (current + 1) % storyImages.length);
    }, 4500);

    return () => window.clearInterval(slideshow);
  }, []);

  const sharePage = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Joannah Eyimife Memorial",
          text: "Remembering and celebrating the life of Joannah Eyimife.",
          url: window.location.href,
        });
      } catch { /* The visitor dismissed the share sheet. */ }
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const shareInvitation = async () => {
    const invitationUrl = `${window.location.origin}${window.location.pathname}#service`;
    const shareData = {
      title: "Celebration of Life — Chief (Mrs.) Joannah Titilayo Eyimife Arokoyo, JP",
      text: "You are warmly invited to celebrate the life and memories of Mrs Joannah Titilayo Eyimife. View the family invitation and programme:",
      url: invitationUrl,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {
        // The visitor may close the share sheet; no error needs to be shown.
      }
      return;
    }

    try {
      await navigator.clipboard.writeText(invitationUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt("Copy the invitation link:", invitationUrl);
    }
  };

  const closeMenu = () => setMenuOpen(false);

  const submitTribute = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTributeSubmitting(true);
    setTributeFeedback("");
    const { error } = await supabase.from("memorial_tributes").insert({
      author_name: tributeName.trim(),
      message: tributeMessage.trim(),
      status: "pending",
    });
    setTributeSubmitting(false);
    if (error) {
      setTributeFeedback("We could not submit your message. Please try again.");
      return;
    }
    setTributeName("");
    setTributeMessage("");
    setTributeFeedback("Thank you. Your tribute has been received and will appear after family approval.");
  };

  const loadAdminTributes = async () => {
    const { data, error } = await supabase
      .from("memorial_tributes")
      .select("id, author_name, message, status, submitted_at")
      .order("submitted_at", { ascending: false });
    if (error) {
      setAdminFeedback("Unable to load submissions. Please refresh and try again.");
      return;
    }
    setAdminTributes(data ?? []);
  };

  const adminLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAdminLoading(true);
    setAdminFeedback("");
    const { data, error } = await supabase.auth.signInWithPassword({ email: adminEmail.trim(), password: adminPassword });
    if (error || !data.user) {
      setAdminLoading(false);
      setAdminFeedback("Login failed. Check your email and password.");
      return;
    }
    const { data: membership, error: membershipError } = await supabase
      .from("memorial_admins")
      .select("user_id")
      .eq("user_id", data.user.id)
      .maybeSingle();
    if (membershipError || !membership) {
      await supabase.auth.signOut();
      setAdminLoading(false);
      setAdminFeedback("This account is not authorised to manage memorial tributes.");
      return;
    }
    setAdminUser(true);
    setAdminPassword("");
    await loadAdminTributes();
    setAdminLoading(false);
  };

  const beginTributeEdit = (item: { id: string; author_name: string; message: string }) => {
    setEditingTributeId(item.id);
    setEditingAuthorName(item.author_name);
    setEditingMessage(item.message);
    setAdminFeedback("");
  };

  const cancelTributeEdit = () => {
    setEditingTributeId(null);
    setEditingAuthorName("");
    setEditingMessage("");
  };

  const saveTributeEdit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!editingTributeId) return;
    setSavingTributeEdit(true);
    setAdminFeedback("");
    const { error } = await supabase
      .from("memorial_tributes")
      .update({ author_name: editingAuthorName.trim(), message: editingMessage.trim() })
      .eq("id", editingTributeId);
    setSavingTributeEdit(false);
    if (error) {
      setAdminFeedback("We could not save your changes. Please try again.");
      return;
    }
    cancelTributeEdit();
    await loadAdminTributes();
    const { data } = await supabase
      .from("memorial_tributes")
      .select("id, author_name, message, submitted_at")
      .eq("status", "published")
      .order("published_at", { ascending: false });
    setPublishedTributes(data ?? []);
    setAdminFeedback("Tribute updated successfully.");
  };

  const updateTributeStatus = async (id: string, status: "published" | "rejected") => {
    setAdminFeedback("");
    const update = status === "published"
      ? { status, published_at: new Date().toISOString() }
      : { status, published_at: null };
    const { error } = await supabase.from("memorial_tributes").update(update).eq("id", id);
    if (error) {
      setAdminFeedback("We could not update that tribute. Please try again.");
      return;
    }
    await loadAdminTributes();
    const { data } = await supabase
      .from("memorial_tributes")
      .select("id, author_name, message, submitted_at")
      .eq("status", "published")
      .order("published_at", { ascending: false });
    setPublishedTributes(data ?? []);
    setAdminFeedback("Tribute updated successfully.");
  };

  const adminLogout = async () => {
    await supabase.auth.signOut();
    setAdminUser(false);
    setAdminTributes([]);
    setAdminFeedback("You have signed out.");
  };

  return (
    <div className="site-shell">
      <style>{`
        .service-section { position: relative; overflow: hidden; }
        .service-invitation { position: relative; isolation: isolate; }
        .floral-frame { position: absolute; inset: 0; overflow: hidden; pointer-events: none; z-index: 0; }
        .floral-spray { position: absolute; display: flex; align-items: center; gap: 5px; opacity: .9; filter: drop-shadow(0 5px 9px rgba(0,0,0,.16)); }
        .floral-spray span { display: inline-block; transform-origin: 50% 85%; animation: flower-sway 5.5s ease-in-out infinite; }
        .floral-spray span:nth-child(2) { animation-delay: -.9s; }
        .floral-spray span:nth-child(3) { animation-delay: -1.8s; }
        .floral-top-left { top: 18px; left: 16px; transform: rotate(-18deg); }
        .floral-top-right { top: 24px; right: 14px; transform: rotate(18deg) scaleX(-1); }
        .floral-bottom-left { bottom: 28px; left: 12px; transform: rotate(12deg); }
        .floral-bottom-right { bottom: 20px; right: 12px; transform: rotate(-12deg) scaleX(-1); }
        .floral-spray span:nth-child(1) { font-size: clamp(25px, 4vw, 44px); }
        .floral-spray span:nth-child(2) { font-size: clamp(18px, 3vw, 30px); }
        .floral-spray span:nth-child(3) { font-size: clamp(14px, 2.4vw, 24px); }
        .floating-petals { position: absolute; inset: 0; overflow: hidden; pointer-events: none; z-index: 0; }
        .floating-petals i { position: absolute; top: -35px; font-style: normal; opacity: 0; animation: petal-drift 13s linear infinite; }
        .floating-petals i:nth-child(1) { left: 12%; animation-delay: 0s; }
        .floating-petals i:nth-child(2) { left: 29%; animation-delay: 3s; animation-duration: 16s; }
        .floating-petals i:nth-child(3) { left: 68%; animation-delay: 1.5s; animation-duration: 15s; }
        .floating-petals i:nth-child(4) { left: 87%; animation-delay: 5s; animation-duration: 17s; }
        .service-invitation > :not(.floral-frame):not(.floating-petals) { position: relative; z-index: 1; }
        .invitation-share-wrap { display: flex; justify-content: center; margin: 34px auto 8px; }
        .invitation-share-button { display: inline-flex; align-items: center; justify-content: center; gap: 10px; padding: 15px 27px; border: 1px solid #e8c47b; border-radius: 999px; background: linear-gradient(135deg,#f6d99b,#d7a84f); color: #173d30; font: inherit; font-size: 12px; font-weight: 800; letter-spacing: .13em; cursor: pointer; box-shadow: 0 8px 24px rgba(0,0,0,.18); transition: transform .25s ease, box-shadow .25s ease, filter .25s ease; }
        .invitation-share-button:hover { transform: translateY(-3px); box-shadow: 0 13px 30px rgba(0,0,0,.24); filter: saturate(1.12); }
        .invitation-share-button:focus-visible { outline: 3px solid #fff; outline-offset: 4px; }
        @keyframes flower-sway { 0%,100% { transform: rotate(-4deg) translateY(0); } 50% { transform: rotate(5deg) translateY(-5px); } }
        @keyframes petal-drift { 0% { transform: translate3d(0,-20px,0) rotate(0deg); opacity: 0; } 12% { opacity: .55; } 80% { opacity: .42; } 100% { transform: translate3d(55px,620px,0) rotate(260deg); opacity: 0; } }
        @media (max-width: 640px) {
          .floral-top-left { top: 8px; left: 3px; }
          .floral-top-right { top: 8px; right: 3px; }
          .floral-bottom-left { bottom: 8px; left: 2px; }
          .floral-bottom-right { bottom: 8px; right: 2px; }
          .invitation-share-button { padding: 13px 19px; font-size: 10px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .floral-spray span, .floating-petals i { animation: none !important; }
          .invitation-share-button { transition: none; }
        }


        /* Centrally align the burial programme */
        .burial-arrangements {
          width: min(100% - 40px, 860px) !important;
          max-width: 860px !important;
          margin: 42px auto 0 !important;
          box-sizing: border-box;
        }
        
        .burial-arrangements > .eyebrow {
          text-align: center;
          margin-bottom: 32px;
        }
        
        .arrangement-list {
          width: 100% !important;
          max-width: none !important;
          margin: 0 auto !important;
          box-sizing: border-box;
        }
        
        .invitation-event {
          display: grid;
          grid-template-columns: 100px minmax(0, 1fr);
          align-items: start;
          gap: 28px;
          width: 100%;
          box-sizing: border-box;
        }
        
        .invitation-event .event-number {
          text-align: center;
        }
        
        .invitation-event .event-content {
          width: 100%;
          min-width: 0;
          text-align: left;
        }
        
        .invitation-event .burial-date {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 26px;
        }
        
        .invitation-event .burial-field {
          display: grid;
          grid-template-columns: 150px minmax(0, 1fr);
          align-items: start;
          gap: 20px;
          margin-bottom: 20px;
          text-align: left;
        }
        
        .invitation-event .burial-field strong {
          overflow-wrap: anywhere;
        }
        
        @media (max-width: 640px) {
          .burial-arrangements {
            width: calc(100% - 32px) !important;
          }
        
          .invitation-event {
            grid-template-columns: 48px minmax(0, 1fr);
            gap: 12px;
          }
        
          .invitation-event .burial-field {
            grid-template-columns: 85px minmax(0, 1fr);
            gap: 10px;
          }
        
          .invitation-event .burial-date {
            align-items: flex-start;
            gap: 8px;
          }
        }

        .tribute-submit-form {
          font-family: Georgia, "Times New Roman", serif;
        }
        
        .tribute-submit-form h3 {
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(26px, 3vw, 34px);
          font-weight: 600;
          letter-spacing: -0.5px;
          color: #173d30;
        }
        
        .tribute-form-description {
          font-family: Georgia, "Times New Roman", serif;
          font-size: 17px;
          font-style: italic;
          line-height: 1.9;
          color: #68645d;
        }
        
        .tribute-form-label {
          font-family: Georgia, "Times New Roman", serif;
          font-size: 17px;
          font-weight: 600;
          letter-spacing: 0.2px;
        }
        
        .tribute-form-control {
          font-family: Georgia, "Times New Roman", serif;
          font-size: 16px;
          line-height: 1.8;
        }
        
        .tribute-form-control::placeholder {
          font-family: Georgia, "Times New Roman", serif;
          font-style: italic;
          color: #999184;
          opacity: 1;
        }
        
        .tribute-submit-button {
          font-family: Georgia, "Times New Roman", serif;
          font-weight: 700;
          letter-spacing: 1.5px;
          text-transform: uppercase;
        }
        


      `}</style>
      <div className="announcement"><span className="gold-dot" /> A LIFE REMEMBERED. A LEGACY THAT LIVES ON.</div>

      <header className="header">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">J<span>✦</span>E</span>
          <span className="brand-name">JOANNAH EYIMIFE<small>IN LOVING MEMORY</small></span>
        </a>
        <button className="mobile-menu" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#story" onClick={closeMenu}>Her Story</a>
          <a href="#gallery" onClick={closeMenu}>Gallery</a>
          <a href="#service" onClick={closeMenu}>Celebration of Life</a>
          <a href="#tributes" onClick={closeMenu}>Tributes</a>
          <button className="nav-share" onClick={sharePage}><Share2 size={15} /> {copied ? "Link copied" : "Share memorial"}</button>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-image" />
          <div className="hero-shade" />
          <div className="hero-content">
            <p className="eyebrow light">IN LOVING MEMORY OF</p>
            <div className="ornament"><span /> ✦ <span /></div>
            <h1>Chief (Mrs.) Joannah <br /><em>Titilayo Eyimife Arokoyo, JP</em></h1>
            <p className="hero-subtitle">A beautiful life. A precious legacy. An everlasting love.</p>
            <p className="hero-copy">Though she is no longer with us in person, the love she gave and the lives she touched will remain forever.</p>
            <a href="#story" className="gold-button">CELEBRATE HER LIFE <ArrowDown size={16} /></a>
          </div>
          <div className="hero-bottom"><span>FOREVER IN OUR HEARTS</span><span className="hero-line" /><span>✦</span></div>
        </section>

        <section className="intro section-wrap">
          <div className="intro-symbol">❝</div>
          <p className="intro-quote">“A life so beautifully lived deserves to be beautifully remembered.”</p>
          <p className="intro-note">We invite family, friends and all whose lives she touched to remember, celebrate and honour our Mother, Grandmother, Great-Grand Mother Mrs  Joannah Titilayo Eyimife Arokoyo.</p>
        </section>

        <section className="story section-wrap" id="story">
          <div className="story-photo story-photo-slideshow">
            {storyImages.map((photo, index) => (
              <img
                key={`${photo.src}-${index}`}
                src={photo.src}
                alt={photo.alt}
                className={index === activeStoryImage ? "story-slide active" : "story-slide"}
                aria-hidden={index !== activeStoryImage}
              />
            ))}
            <div className="story-slide-dots" aria-label="Choose a photograph">
              {storyImages.map((photo, index) => (
                <button
                  key={`${photo.src}-${index}`}
                  type="button"
                  className={index === activeStoryImage ? "story-dot active" : "story-dot"}
                  onClick={() => setActiveStoryImage(index)}
                  aria-label={`Show photograph ${index + 1}`}
                  aria-pressed={index === activeStoryImage}
                />
              ))}
            </div>
            <div className="photo-caption">100 YEARS</div>
          </div>
          <div className="story-copy">
            <p className="eyebrow">THE WOMAN WE CELEBRATE</p>
            <h2>A story worth<br /><em>remembering.</em></h2>
            <div className="small-rule" />
            <p>Every life is a story. Some stories become part of the hearts and histories of generations. Mrs Joannah Eyimife’s story is one we gather to honour with love, gratitude and deep appreciation.</p>
            <p>This space is dedicated to sharing the chapters that made her who she was — her beginnings, the people she loved, the values she lived by and the memories that will continue to bring comfort and inspiration.</p>
            <button className="placeholder-note biography-trigger" onClick={() => setBiographyOpen(true)}>
              Read her full biography <ArrowRight size={14} />
            </button>
          </div>
        </section>

        {biographyOpen && (
          <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setBiographyOpen(false); }}>
            <section className="biography-modal" role="dialog" aria-modal="true" aria-labelledby="biography-title">
              <button className="modal-close" onClick={() => setBiographyOpen(false)} aria-label="Close biography"><X /></button>
              <p className="eyebrow">HER JOURNEY. HER STORY. HER LEGACY.</p>
              <h2 id="biography-title">Celebrating a Legacy of Love, <em> Sacrifice, and Unwavering Faith</em></h2>
              <div className="small-rule" />
              <p>Chief (Mrs.) Joannah Titilayo Eyimife Arokoyo, JP.</p>
              <p>Some lives are measured by the years they lived, while others are measured by the countless lives they touched. The life of Chief (Mrs.) Joannah Titilayo Eyimife Arokoyo, JP was a beautiful testimony of love, sacrifice, generosity, resilience, and unwavering faith in God. Her journey was one of selfless devotion to her family, her church, her community, and all who came within the circle of her warmth and kindness.</p>
              <p>Mama was born into the family of Chief James Eniorisagbe Obanaiye and Madam Abigail Oluronwo Obanaiye (Nee Okah) of Otu-Kabba, Kogi State, Nigeria. She was the third of her mother's seven children. Born into a humble home, she learned from an early age the values of hard work, diligence, and perseverance that would later define her life.</p>
              <p>Her father, Chief James Eniorisagbe Obanaiye, was a respected and industrious farmer blessed with many children, while her mother, Madam Abigail Oluronwo Obanaiye, nurtured her children with wisdom and strength. Though Mama had no formal education, life itself became her classroom. As a young girl, she worked alongside her parents in farming and trading, developing the discipline, resilience, and entrepreneurial spirit that later became her hallmark.</p>
              <p>She was united in marriage to Pa Samuel Eyimife Arokoyo of Aiyedun-Egunbe, Kabba, and together they built a home founded on love, hard work, mutual respect, and faith. As her husband prospered as a farmer specializing in coffee, cocoa, and yam cultivation, Mama stood faithfully by his side as more than a wife. She became his trusted partner and pillar of support, taking full responsibility for trading the farm produce between Kabba and Onitsha. Through her tireless efforts and business acumen, she helped strengthen the family's economic foundation. Their union was blessed with six children, and from the very beginning, Mama made their future her life's mission.</p>
              <p>Her greatest dream was not wealth or recognition but the success and wellbeing of her children. In a remarkable act of courage and sacrifice, she relocated to Kaduna in 1976 in pursuit of better opportunities that would enable her provide quality education and a brighter future for her family. Leaving behind familiar surroundings, she ventured into business alongside her dear friend, Madam Aina Mary Arokoyo (Mama Dupe), operating a restaurant business. Through determination, hard work, and God's grace, she eventually established and successfully managed several restaurants of her own.</p>
             
              <p className="bio-editor-note">Every meal she served, every long day she endured, and every sacrifice she made was motivated by one purpose: to ensure her children would enjoy opportunities she herself never had. Her children remain living testimonies of her vision, labor, and unwavering commitment.</p>
              
              <p>At the center of Mama's life was her deep and abiding faith in God. She was baptized into the Anglican Communion in Kabba District on December 15, 1952, and later confirmed by Bishop G. O. Alegbeleye of the then Ondo Diocese. Throughout her life, her relationship with God remained steadfast and unwavering. She served faithfully as an active member of St. Barnabas Anglican Church, Aiyedun-Egunbe, Kabba, and while residing in Kaduna, she worshipped diligently at The Cathedral of St. Michael, Anglican Communion, Kaduna. Upon her return to Kabba in 2001 alongside her beloved husband, they became committed members of Immanuel Anglican Church, Kajola, Kabba, where their devotion and service continued to bless the church family.</p>
              <p>In recognition of her faithful service and exemplary Christian life, she was conferred with Christian Chieftaincy title of Otun Iyalode of Immanuel Anglican Church, Kajola, Kabba, on July 20, 2002, by Rt. Revd. S. O. Oyelade. Over the years, she received numerous awards and commendations for her invaluable contributions to church development. In one of her most celebrated recognitions, she was honored as an Ambassador of the Church on November 20, 2022, a fitting tribute to a woman who represented Christ through both word and deed. Yet beyond titles, awards, and recognition, Mama's greatest distinction was her heart. She was affectionately known as "Iya Olonje" - The Mother of Food. To know Mama was to experience generosity. Her home was a refuge, her table was always open, and her kitchen was a place where countless people experienced love expressed through hospitality. It was often said that no one could visit Mama and leave without eating. She had an extraordinary way of putting the needs of others ahead of her own. She would rather go without anything so that someone else could have enough. This spirit of giving remained with her until her final days. Her generosity was not simply what she did; it was who she was </p>
              <p>Mama loved God deeply, loved people sincerely, and loved her community passionately. Whether interacting with the young or old, the rich or poor, the educated or uneducated, she made everyone feel valued. She possessed a rare gift for making friends everywhere she went, whether in Kabba, Kaduna, Lagos, Eket, or beyond. Her warm smile, welcoming nature, gentle wisdom, and compassionate heart endeared her to all who knew her. She traveled widely across Nigeria and beyond, visiting countries such as Ghana, Turkey, and Israel, where she fulfilled the cherished dream of making a pilgrimage to Jerusalem. Yet regardless of where she traveled, her greatest treasure remained her family and the people she loved.</p>
              
              <p>Mama's legacy lives on not only in the children, grandchildren, and great-grandchildren she leaves behind, but also in the countless lives she touched through simple acts of kindness, encouragement, generosity, and faith.</p>
              <p className="bio-editor-note">Dear Mummy, You gave us far more than words can adequately express. You gave us the gift of family, the warmth of unconditional love, the strength of sacrifice, the beauty of generosity, and the example of a life lived for God and for others.</p>
              
              <p>You taught us that true greatness is found in service, that joy is found in giving, and that love is best demonstrated through action. You were our mother, grandmother, great-grandmother, sister, aunt, mentor, confidant, and friend. To many who were not connected by blood, you became family through your kindness and love.</p>
              <p>Though our hearts ache because of your absence, they are also filled with gratitude for the precious gift of your life. We take comfort in knowing that your race was well run, your faith remained steadfast, and you are now resting peacefully in the presence of the Lord whom you loved and served so faithfully. Your memory will forever remain a blessing, your legacy will continue to inspire generations, and your love will live on in every life you touched.</p>
              <p>Rest peacefully, our beloved Mummy, until we meet again.</p>
              <p>With profound love, gratitude, and cherished memories,</p>
              <p>Children, Grandchildren, Great-Grandchildren, and the Entire Family</p>

            <button className="gold-button" onClick={() => setBiographyOpen(false)}>CLOSE BIOGRAPHY</button>
            </section>
          </div>
        )}

        <section className="legacy-band">
          <div className="legacy-inner">
            <p className="eyebrow light">MORE THAN MEMORIES</p>
            <h2>Her legacy lives<br /><em>in all of us.</em></h2>
            <p>The kindness she shared, the lessons she taught and the love she planted continue to grow in the people who knew her.</p>
            <div className="legacy-stats">
              <div><Heart /><strong>LOVE</strong><span>That never fades</span></div>
              <div><Camera /><strong>MEMORIES</strong><span>That time cannot erase</span></div>
              <div><Quote /><strong>LEGACY</strong><span>That lives through generations</span></div>
            </div>
          </div>
        </section>

        <section className="gallery-section section-wrap" id="gallery">
          <div className="section-heading">
            <p className="eyebrow">A COLLECTION OF MOMENTS</p>
            <h2>Memories to <em>treasure.</em></h2>
            <p>Every photograph holds a moment. Every moment tells a story.</p>
          </div>
          <div className="gallery-grid">
            {gallery.map((item, index) => (
              <article className={`gallery-card gallery-card-${index + 1}`} key={item.title}>
                <img src={item.image} alt={item.title} />
                <div className="gallery-overlay"><span>{item.title}</span><small>{item.note}</small></div>
              </article>
            ))}
          </div>
          {showMorePhotos && (
            <div className="gallery-grid gallery-grid-more">
              {moreGallery.map((item, index) => (
                <article className="gallery-card" key={`${item.title}-${index}`}>
                  <img src={item.image} alt={item.title} />
                  <div className="gallery-overlay"><span>{item.title}</span><small>{item.note}</small></div>
                </article>
              ))}
            </div>
          )}
          <button className="outline-button gallery-more-button" onClick={() => setShowMorePhotos(!showMorePhotos)}>
            {showMorePhotos ? "SHOW FEWER PHOTOS" : "VIEW MORE PHOTOS"} <Camera size={15} />
          </button>
         
        </section>

        <section className="service-section" id="service">
          <div className="service-invitation">
            <div className="floral-frame" aria-hidden="true">
              <div className="floral-spray floral-top-left"><span>🌸</span><span>🌿</span><span>🌼</span></div>
              <div className="floral-spray floral-top-right"><span>🌺</span><span>🌿</span><span>🌷</span></div>
              <div className="floral-spray floral-bottom-left"><span>🌷</span><span>🌿</span><span>🌸</span></div>
              <div className="floral-spray floral-bottom-right"><span>🌼</span><span>🌿</span><span>🌺</span></div>
            </div>
            <div className="floating-petals" aria-hidden="true">
              <i>🌸</i><i>🌺</i><i>✿</i><i>🌼</i>
            </div>
            <p className="eyebrow light">A FAMILY INVITATION</p>
            <div className="invitation-ornament"><span /> ✦ <span /></div>
            <h2>Celebration<br />of <em>Life.</em></h2>
            <p className="invitation-intro">
              With love and gratitude, family and friends are invited to come together
              to honour the life of Mrs Joannah Eyimife and celebrate the memories we hold dear.
            </p>
            <p className="service-note"></p>

            
<div className="burial-arrangements">
  <p className="eyebrow light">ORDER OF EVENTS</p>

  <div className="arrangement-list">
    {burialArrangements.map((item, index) => (
      <article className="burial-card invitation-event" key={item.date}>
        <div className="event-number">0{index + 1}</div>

        <div className="event-content">
          <div className="burial-date">
            <CalendarDays size={18} />
            <strong>{item.date}</strong>
          </div>

          <div className="burial-field">
            <span>ACTIVITY</span>
            <strong>{item.activity}</strong>
          </div>

          <div className="burial-field">
            <span>TIME</span>
            <strong>{item.time}</strong>
          </div>

          <div className="burial-field">
            <span>LOCATION</span>
            <strong>{item.location}</strong>
          </div>

          {item.directions ? (
            <a
              className="directions-link"
              href={item.directions}
              target="_blank"
              rel="noreferrer"
            >
              <Navigation size={14} /> GET DIRECTIONS
            </a>
          ) : (
            <span className="directions-pending">
              <Navigation size={14} />
              Directions will be added when venue is confirmed
            </span>
          )}
        </div>
      </article>
    ))}
  </div>
</div>

            <div className="invitation-share-wrap">
              <button className="invitation-share-button" type="button" onClick={shareInvitation}>
                <Share2 size={17} />
                {copied ? "INVITATION LINK COPIED" : "SHARE INVITATION"}
              </button>
            </div>
          </div>

          <div className="memorial-keepsake">
            <div className="keepsake-border">
              <p className="keepsake-kicker">IN LOVING MEMORY OF</p>
              <div className="keepsake-flower">✦</div>
              <h3>Chief (Mrs.) Joannah <br /><em> Titilayo Eyimife Arokoyo, JP</em></h3>
              <div className="keepsake-divider"><span /> ✧ <span /></div>
              <p className="keepsake-dates">100years (1926 - 2026)</p>
              <p className="keepsake-closing">FOREVER LOVED<br />NEVER FORGOTTEN</p>
            </div>
          </div>
        </section>

        <section className="tributes-section section-wrap" id="tributes">
          <div className="section-heading">
            <p className="eyebrow">WORDS FROM THE HEART</p>
            <h2>Messages of <em>love.</em></h2>
            <p>Remembering a life through the words and memories of those who knew her.</p>
          </div>
          <div className="tribute-grid">
            {[...tributes.map((item, index) => ({
              id: `family-${index}`,
              initials: item.initials,
              name: item.name,
              date: item.date,
              message: item.message,
            })), ...publishedTributes.map((item) => ({
              id: item.id,
              initials: item.author_name.trim().split(/\s+/).map((part) => part[0]).join("").slice(0, 2).toUpperCase(),
              name: item.author_name,
              date: new Date(item.submitted_at).toLocaleDateString("en-NG", { month: "long", year: "numeric" }),
              message: item.message,
            }))].slice(0, showAllTributes ? undefined : 2).map((item) => (
              <article className="tribute-card" key={item.id}>
                <Quote className="tribute-quote" />
                <p>{item.message}</p>
                <div className="tribute-author"><span>{item.initials}</span><div><strong>{item.name}</strong><small>{item.date}</small></div></div>
              </article>
            ))}
          </div>
          <div style={{ textAlign: "center", margin: "24px auto" }}>
            <button type="button" className="outline-button" onClick={() => setShowAllTributes(!showAllTributes)}>{showAllTributes ? "SHOW LESS" : "VIEW MORE"}
              <ChevronDown
                size={15}
                style={{
                  transform: showAllTributes ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform 0.3s ease",
                }}
              />
            </button>
          </div>
          <form className="tribute-submit-form" onSubmit={submitTribute} style={{ maxWidth: 760, margin: "54px auto 30px", padding: "30px", background: "#f7f5ef", borderRadius: 12, textAlign: "left" }}>
            <p className="eyebrow">SHARE YOUR MEMORIES</p>
            <h3 style={{ color: "#173d30", marginTop: 0 }}>Leave a tribute</h3>
            <p style={{ color: "#666", lineHeight: 1.7 }}>Share a memory, message of condolence or words of appreciation. Your tribute will be reviewed by the family before it is published.</p>
            <label htmlFor="tribute-author" style={{ display: "block", margin: "18px 0 7px", fontWeight: 700 }}>Your name</label>
            <input id="tribute-author" value={tributeName} onChange={(event) => setTributeName(event.target.value)} required minLength={2} maxLength={120} placeholder="Enter the name you want displayed" style={{ width: "100%", boxSizing: "border-box", padding: 13, border: "1px solid #d8d2c4", borderRadius: 6, font: "inherit" }} />
            <label htmlFor="tribute-message" style={{ display: "block", margin: "18px 0 7px", fontWeight: 700 }}>Your tribute</label>
            <textarea id="tribute-message" value={tributeMessage} onChange={(event) => setTributeMessage(event.target.value)} required minLength={10} maxLength={10000} rows={6} placeholder="Write your tribute here..." style={{ width: "100%", boxSizing: "border-box", padding: 13, border: "1px solid #d8d2c4", borderRadius: 6, font: "inherit", resize: "vertical" }} />
            <button className="gold-button" type="submit" disabled={tributeSubmitting} style={{ marginTop: 18, border: 0, cursor: tributeSubmitting ? "wait" : "pointer", opacity: tributeSubmitting ? 0.7 : 1 }}><Send size={15} /> {tributeSubmitting ? "SUBMITTING..." : "SUBMIT TRIBUTE"}</button>
            {tributeFeedback && <p role="status" style={{ marginTop: 15, color: "#173d30", lineHeight: 1.6 }}>{tributeFeedback}</p>}
          </form>

          <div style={{ textAlign: "center", margin: "24px auto" }}>
            <button type="button" className="placeholder-note" onClick={() => { setAdminPanelOpen(!adminPanelOpen); setAdminFeedback(""); }} style={{ background: "none", border: 0, cursor: "pointer", color: "#777", font: "inherit", fontSize: 13 }}>
              <ShieldCheck size={15} style={{ verticalAlign: "middle", marginRight: 6 }} /> Family administrator
            </button>
          </div>

          {adminPanelOpen && (
            <section className="memorial-admin-panel">
              <h3 style={{ color: "#173d30", marginTop: 0 }}>Memorial tribute administration</h3>
              {!adminUser ? (
                <div className="admin-login-layout">
                  <div className="admin-login-intro">
                    <span className="admin-panel-kicker">FAMILY ACCESS</span>
                    <h4>Welcome back.</h4>
                    <p>Sign in to review messages shared in memory of Joannah Eyimife. Only authorised family administrators can access submissions.</p>
                    <div className="admin-login-ornament">✦ <span /> ✦</div>
                  </div>
                  <form className="admin-login-form" onSubmit={adminLogin}>
                    <label htmlFor="admin-email">Administrator email</label>
                    <input
                      id="admin-email"
                      type="email"
                      value={adminEmail}
                      onChange={(event) => setAdminEmail(event.target.value)}
                      required
                      autoComplete="username"
                      placeholder="Enter administrator email"
                    />
                    <label htmlFor="admin-password">Password</label>
                    <div className="admin-password-wrap">
                      <input
                        id="admin-password"
                        type={adminPasswordVisible ? "text" : "password"}
                        value={adminPassword}
                        onChange={(event) => setAdminPassword(event.target.value)}
                        required
                        autoComplete="current-password"
                        placeholder="Enter your password"
                      />
                      <button
                        type="button"
                        className="admin-password-toggle"
                        onClick={() => setAdminPasswordVisible((visible) => !visible)}
                        aria-label={adminPasswordVisible ? "Hide password" : "Show password"}
                        aria-pressed={adminPasswordVisible}
                      >
                        {adminPasswordVisible ? <EyeOff size={19} /> : <Eye size={19} />}
                      </button>
                    </div>
                    <button className="admin-login-button" type="submit" disabled={adminLoading}>
                      <LogIn size={17} /> {adminLoading ? "SIGNING IN..." : "SIGN IN SECURELY"}
                    </button>
                  </form>
                </div>
              ) : (
                <div className="admin-dashboard">
                  <div className="admin-dashboard-header">
                    <div>
                      <span className="admin-panel-kicker">FAMILY DASHBOARD</span>
                      <h4>Tribute submissions</h4>
                      <p>Review each message before it is published on the memorial website.</p>
                    </div>
                    <button type="button" onClick={adminLogout} className="admin-logout-button"><LogOut size={16} /> SIGN OUT</button>
                  </div>
                  <div className="admin-stat-grid">
                    <div className="admin-stat-card"><span>Pending review</span><strong>{adminTributes.filter((item) => item.status === "pending").length}</strong></div>
                    <div className="admin-stat-card"><span>Published</span><strong>{adminTributes.filter((item) => item.status === "published").length}</strong></div>
                    <div className="admin-stat-card"><span>Rejected</span><strong>{adminTributes.filter((item) => item.status === "rejected").length}</strong></div>
                    <div className="admin-stat-card admin-stat-total"><span>Total received</span><strong>{adminTributes.length}</strong></div>
                  </div>
                  <div className="admin-submissions-heading">
                    <h5>All submissions</h5>
                    <span>{adminTributes.length} {adminTributes.length === 1 ? "message" : "messages"}</span>
                  </div>
                  {adminTributes.length === 0 ? (
                    <div className="admin-empty-state"><Heart size={24} /><strong>No submissions yet</strong><p>New tributes will appear here when visitors submit them.</p></div>
                  ) : adminTributes.map((item) => (
                    <article className="admin-tribute-card" key={item.id}>
                      <div className="admin-tribute-topline">
                        <div className="admin-contributor"><span className="admin-contributor-avatar">{item.author_name.trim().slice(0, 1).toUpperCase()}</span><strong>{item.author_name}</strong></div>
                        <span className={`admin-status admin-status-${item.status}`}>{item.status}</span>
                      </div>
                      {editingTributeId === item.id ? (
                        <form className="admin-edit-form" onSubmit={saveTributeEdit}>
                          <label htmlFor={`edit-author-${item.id}`}>Contributor name</label>
                          <input
                            id={`edit-author-${item.id}`}
                            value={editingAuthorName}
                            onChange={(event) => setEditingAuthorName(event.target.value)}
                            minLength={2}
                            maxLength={120}
                            required
                          />
                          <label htmlFor={`edit-message-${item.id}`}>Tribute message</label>
                          <textarea
                            id={`edit-message-${item.id}`}
                            value={editingMessage}
                            onChange={(event) => setEditingMessage(event.target.value)}
                            minLength={10}
                            maxLength={10000}
                            rows={7}
                            required
                          />
                          <div className="admin-edit-actions">
                            <button type="submit" className="admin-publish-button" disabled={savingTributeEdit}>{savingTributeEdit ? "SAVING..." : "SAVE CHANGES"}</button>
                            <button type="button" className="admin-reject-button" onClick={cancelTributeEdit} disabled={savingTributeEdit}>CANCEL</button>
                          </div>
                        </form>
                      ) : (
                        <p className="admin-tribute-message">{item.message}</p>
                      )}
                      <div className="admin-tribute-footer">
                        <time>{new Date(item.submitted_at).toLocaleString("en-NG", { dateStyle: "medium", timeStyle: "short" })}</time>
                        <div className="admin-tribute-actions">
                          {editingTributeId !== item.id && <button type="button" className="admin-edit-button" onClick={() => beginTributeEdit(item)}>EDIT</button>}
                          {item.status !== "published" && <button type="button" className="admin-publish-button" onClick={() => updateTributeStatus(item.id, "published")}>PUBLISH</button>}
                          {item.status !== "rejected" && <button type="button" className="admin-reject-button" onClick={() => updateTributeStatus(item.id, "rejected")}>REJECT</button>}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
              {adminFeedback && <p role="status" style={{ color: "#173d30", marginTop: 14 }}>{adminFeedback}</p>}
            </section>
          )}

        </section>

        <section className="closing">
          <div className="closing-ornament">✦</div>
          <p className="eyebrow light">ALWAYS REMEMBERED</p>
          <h2>Until we meet<br /><em>again.</em></h2>
          <p>May her memory remain a blessing, and may the love she shared continue to unite us.</p>
          <button className="gold-button" onClick={sharePage}><Share2 size={16} /> SHARE HER MEMORIAL</button>
        </section>
      </main>

      <footer className="footer">
        <a className="footer-brand" href="#home">JOANNAH EYIMIFE <span>✦</span> MEMORIAL</a>
        <p>Created with love. Remembered forever.</p>
        <a href="#home" className="back-top">BACK TO TOP ↑</a>
        <small>© {new Date().getFullYear()} Joannah Eyimife Memorial</small>
      </footer>
    </div>
  );
}

export default App;
