const { useState, useEffect, useMemo } = React;

    // =========================================================================
    // SUPABASE KONFİQURASİYASI
    // =========================================================================
    const SUPABASE_URL = "https://dnpzjnomkvcjgoczzlbn.supabase.co";
    const SUPABASE_ANON_KEY = "sb_publishable_HoFxBDPmoEe8extS2OHGEw_ApQ4zl1G";

    const isSupabaseConfigured = () => {
      const savedUrl = localStorage.getItem("babek_sb_url") || SUPABASE_URL;
      const savedKey = localStorage.getItem("babek_sb_key") || SUPABASE_ANON_KEY;
      return (
        savedUrl &&
        savedKey &&
        !savedUrl.includes("SIZIN-LAYIHE") &&
        !savedKey.includes("SIZIN-ANON-ACARINIZ")
      );
    };

    let _supabaseClient = null;
    const getSupabaseClient = () => {
      if (!isSupabaseConfigured()) return null;
      if (_supabaseClient) return _supabaseClient;
      const url = localStorage.getItem("babek_sb_url") || SUPABASE_URL;
      const key = localStorage.getItem("babek_sb_key") || SUPABASE_ANON_KEY;
      _supabaseClient = window.supabase.createClient(url, key, {
        auth: { persistSession: true, autoRefreshToken: true }
      });
      return _supabaseClient;
    };

    // =========================================================================
    // BABƏK RAYONU — 37 ÜMUMTƏHSİL MƏKTƏBİ (35 Tam Orta + 2 Ümumi Orta)
    // =========================================================================
    const SCHOOLS = [
      // 35 Tam Orta Məktəb (1–11-ci siniflər)
      { id: "babek_seher_1", name: "Babək şəhər 1 nömrəli tam orta məktəb", type: "tam_orta", maxGrade: 11 },
      { id: "babek_seher_2", name: "Babək şəhər 2 nömrəli tam orta məktəb", type: "tam_orta", maxGrade: 11 },
      { id: "cehri_1", name: "Cəhri qəsəbə 1 nömrəli tam orta məktəb", type: "tam_orta", maxGrade: 11 },
      { id: "cehri_2", name: "Cəhri qəsəbə 2 nömrəli tam orta məktəb", type: "tam_orta", maxGrade: 11 },
      { id: "nehrem_1", name: "Nehrəm qəsəbə 1 nömrəli tam orta məktəb", type: "tam_orta", maxGrade: 11 },
      { id: "nehrem_2", name: "Nehrəm qəsəbə 2 nömrəli tam orta məktəb", type: "tam_orta", maxGrade: 11 },
      { id: "nehrem_3", name: "Nehrəm qəsəbə 3 nömrəli tam orta məktəb", type: "tam_orta", maxGrade: 11 },
      { id: "asagi_buzqov", name: "Aşağı Buzqov kənd tam orta məktəbi", type: "tam_orta", maxGrade: 11 },
      { id: "asagi_uzunoba", name: "Aşağı Uzunoba kənd tam orta məktəbi", type: "tam_orta", maxGrade: 11 },
      { id: "cesmebasar", name: "Çeşməbasar kənd tam orta məktəbi", type: "tam_orta", maxGrade: 11 },
      { id: "didivar", name: "Didivar kənd tam orta məktəbi", type: "tam_orta", maxGrade: 11 },
      { id: "germecataq", name: "Gərməçataq kənd tam orta məktəbi", type: "tam_orta", maxGrade: 11 },
      { id: "goynuk", name: "Göynük kənd tam orta məktəbi", type: "tam_orta", maxGrade: 11 },
      { id: "guznut", name: "Güznüt kənd tam orta məktəbi", type: "tam_orta", maxGrade: 11 },
      { id: "hacivar", name: "Hacıvar kənd tam orta məktəbi", type: "tam_orta", maxGrade: 11 },
      { id: "kalbaoruc_dize", name: "Kalbaoruc Dizə kənd tam orta məktəbi", type: "tam_orta", maxGrade: 11 },
      { id: "kerimbeyli", name: "Kərimbəyli kənd tam orta məktəbi", type: "tam_orta", maxGrade: 11 },
      { id: "kultepec", name: "Kültəpə kənd tam orta məktəbi", type: "tam_orta", maxGrade: 11 },
      { id: "qahab", name: "Qahab kənd tam orta məktəbi", type: "tam_orta", maxGrade: 11 },
      { id: "qaraqala", name: "Qaraqala kənd tam orta məktəbi", type: "tam_orta", maxGrade: 11 },
      { id: "qosadize", name: "Qoşadizə kənd tam orta məktəbi", type: "tam_orta", maxGrade: 11 },
      { id: "memmedrza_dize", name: "Məmmədrza Dizə kənd tam orta məktəbi", type: "tam_orta", maxGrade: 11 },
      { id: "mezre", name: "Məzrə kənd tam orta məktəbi", type: "tam_orta", maxGrade: 11 },
      { id: "naxisnergiz", name: "Naxışnərgiz kənd tam orta məktəbi", type: "tam_orta", maxGrade: 11 },
      { id: "necefelidize", name: "Nəcəfəlidizə kənd tam orta məktəbi", type: "tam_orta", maxGrade: 11 },
      { id: "nehecir", name: "Nəhəcir kənd tam orta məktəbi", type: "tam_orta", maxGrade: 11 },
      { id: "nezerabad", name: "Nəzərabad kənd tam orta məktəbi", type: "tam_orta", maxGrade: 11 },
      { id: "payiz", name: "Payız kənd tam orta məktəbi", type: "tam_orta", maxGrade: 11 },
      { id: "sirab", name: "Sirab kənd tam orta məktəbi", type: "tam_orta", maxGrade: 11 },
      { id: "sekerabad", name: "Şəkərabad kənd tam orta məktəbi", type: "tam_orta", maxGrade: 11 },
      { id: "sixmahmud", name: "Şıxmahmud kənd tam orta məktəbi", type: "tam_orta", maxGrade: 11 },
      { id: "vayxir", name: "Vayxır kənd tam orta məktəbi", type: "tam_orta", maxGrade: 11 },
      { id: "yarimca", name: "Yarımca kənd tam orta məktəbi", type: "tam_orta", maxGrade: 11 },
      { id: "yuxari_buzqov", name: "Yuxarı Buzqov kənd tam orta məktəbi", type: "tam_orta", maxGrade: 11 },
      { id: "zeyneddin", name: "Zeynəddin kənd tam orta məktəbi", type: "tam_orta", maxGrade: 11 },

      // 2 Ümumi Orta Məktəb (1–9-cu siniflər)
      { id: "gulsenabad", name: "Gülşənabad kənd ümumi orta məktəbi", type: "umumi_orta", maxGrade: 9 },
      { id: "araz", name: "Araz kənd ümumi orta məktəbi", type: "umumi_orta", maxGrade: 9 }
    ];

    const getGradesForSchool = (schoolId) => {
      const sc = SCHOOLS.find((s) => s.id === schoolId);
      const maxG = sc ? sc.maxGrade : 11;
      const list = [];
      for (let g = 1; g <= maxG; g++) {
        ["A", "B", "C", "D"].forEach((s) => list.push(`${g}${s}`));
      }
      return list;
    };

    const SUBJECTS = [
      "Azərbaycan dili",
      "Riyaziyyat",
      "İngilis dili",
      "Ədəbiyyat",
      "Tarix",
      "Coğrafiya",
      "Fizika",
      "Kimya",
      "Biologiya",
      "İnformatika",
      "Həyat bilgisi",
      "Texnologiya",
      "Təsviri incəsənət",
      "Musiqi",
      "Fiziki tərbiyə"
    ];

    const LESSON_HOURS = [
      "1-ci saat",
      "2-ci saat",
      "3-cü saat",
      "4-cü saat",
      "5-ci saat",
      "6-cı saat",
      "7-ci saat"
    ];

    const TOPICS_DB = {
      "1_Riyaziyyat": ["10 dairəsində ədədlər", "Toplama və çıxma", "20 dairəsində ədədlər", "Həndəsi fiqurlar", "Ölçü vahidləri"],
      "1_Azərbaycan dili": ["Sait və samit səslər", "Heca və söz", "Cümlə haqqında ilkin anlayış", "Böyük hərfin yazılışı"],
      "2_Riyaziyyat": ["100 dairəsində ədədlər", "İkirəqəmli ədədlərin toplanması və çıxılması", "Vurma və bölmə cədvəli", "Perimetr anlayışı"],
      "2_Azərbaycan dili": ["Sözün tərkibi", "Əksmənalı və yaxınmənalı sözlər", "Əsas nitq hissələri haqqında ilkin anlayış", "Cümlənin məqsədə görə növləri"],
      "3_Riyaziyyat": ["1000 dairəsində ədədlər", "Çoxrəqəmli ədədlərin toplanması və çıxılması", "Qalıqlı bölmə", "Sahə və perimetr"],
      "3_Azərbaycan dili": ["İsim, sifət, fel", "Mürəkkəb sözlər", "Mətn üzərində iş", "Durğu işarələri"],
      "4_Riyaziyyat": ["Çoxrəqəmli ədədlər", "Kəsrlər haqqında ilkin anlayış", "Sürət, zaman, məsafə məsələləri", "Həndəsi fiqurlar və bucaqlar"],
      "4_Azərbaycan dili": ["Söz birləşmələri", "Cümlənin baş üzvləri", "Mətnin planının qurulması", "Orfoqrafiya qaydaları"],
      "5_Riyaziyyat": ["Natural ədədlər və onlar üzərində əməllər", "Adi kəsrlər", "Onluq kəsrlər", "Faiz anlayışı", "Bucaqlar və üçbucaqlar", "Tənliklər və məsələ həlli"],
      "5_Azərbaycan dili": ["Fonetika. Səs və hərf", "Ahəng qanunu", "Leksika. Sözün leksik mənası", "Söz yaradıcılığı. Kök və şəkilçi", "İsim və onun halları"],
      "5_İngilis dili": ["To be feli (Present Simple)", "My Family and Daily Routine", "Present Continuous Tense", "Countable and Uncountable Nouns"],
      "6_Riyaziyyat": ["Bölünmə əlamətləri. ƏBOB və ƏKOB", "Tam ədədlər üzərində əməllər", "Nisbət və tənasüb", "Koordinat müstəvisi"],
      "6_Coğrafiya": ["Yer kürəsi və qlobus", "Miqyas və xəritə", "Atmosfer və hava", "Hidrosfer və okeanlar"],
      "7_Fizika": ["Mexaniki hərəkət və sürət", "Ətalət və kütlə", "Qüvvə. Ağırlıq qüvvəsi", "Təzyiq. Paskal qanunu"],
      "7_İnformatika": ["Alqoritm və onun növləri", "Python proqramlaşdırmaya giriş", "İnformasiyanın kodlaşdırılması"],
      "8_Kimya": ["Maddələr və onların xassələri", "Atomun quruluşu", "Dövri sistem qanunu", "Kimyəvi rabitə növləri"],
      "9_Riyaziyyat": ["Kvadrat tənliklər", "Kvadratik funksiya", "Çevrə və dairə", "Ədədi və həndəsi silsilə"],
      "10_Tarix": ["Azərbaycan Xalq Cümhuriyyəti", "Qədim dövlətlər", "İkinci Dünya müharibəsi"],
      "11_Azərbaycan dili": ["Mürəkkəb cümlə növləri", "Durğu işarələrinin işlənməsi", "Üslubiyyat və nitq mədəniyyəti"],
      "11_Biologiya": ["Mikroorqanizmlər və onların əhəmiyyəti", "Genetika və irsiyyət qanunları", "Təkamül nəzəriyyəsi", "Ekoloji sistemlər"]
    };

    // =========================================================================
    // RƏSMİ ARTİ RUBRİK - MÜŞAHİDƏ FORMASI (11 MEYAR)
    // =========================================================================
    const ARTI_CRITERIA = [
      {
        id: 1,
        title: "1. Dərsin planlaşdırılması",
        lookFor: "Dərs sistemli və məqsədyönlü planlaşdırılıbmı? Təlim nəticəsi və qiymətləndirmə meyarları düzgün müəyyənləşdirilibmi? Fəaliyyətlər məntiqi ardıcıllıqla qurulubmu, müxtəlif ehtiyaclar üçün alternativ fəaliyyət və resurslar nəzərdə tutulubmu? Planla dərsin real gedişi uyğunluq təşkil edirmi?",
        levels: [
          "Plan yoxdur və ya formaldır; məqsəd qeyri-müəyyəndir; planla dərsin gedişi uyğun deyil; fəaliyyətlər uzlaşmır.",
          "Plan və ya dərsin gedişi uyğundur; prosesdə bəzi məqsəddənkənar fəaliyyətlər icra olunur.",
          "Dərs məqsədyönlü planlaşdırılıb; təlim nəticəsi, meyarlar və fəaliyyətlər uyğundur; plan və dərsin gedişi uyğunluq təşkil edir.",
          "Dərs sistemli və məqsədyönlü planlaşdırılıb; təlim nəticəsi və qiymətləndirmə meyarları düzgün müəyyənləşdirilib; fəaliyyətlər məntiqi ardıcıllıqla qurulub; müxtəlif ehtiyaclar üçün alternativ fəaliyyət və resurslar hazırlanıb; plan və dərsin gedişi tam uyğundur."
        ]
      },
      {
        id: 2,
        title: "2. Fəaliyyətlərin təlim nəticəsinə uyğunluğu",
        lookFor: "Fəaliyyətlər təlim nəticəsinə birbaşa xidmət edirmi, bir-birini tamamlayırmı, şagirdi nəticəyə addım-addım yaxınlaşdırırmı?",
        levels: [
          "Fəaliyyətlər təlim nəticəsinə xidmət etmir və bir məqsəd ətrafında birləşmir.",
          "Fəaliyyətlərin çoxu nəticəyə uyğundur, lakin bəzi fəaliyyətlər dolayı və ya ümumi xarakter daşıyır.",
          "Fəaliyyətlərin əksəriyyəti təlim nəticəsinə xidmət edir; dərsin ümumi istiqaməti qorunur.",
          "Bütün fəaliyyətlər birbaşa təlim nəticəsinə xidmət edir, bir-birini tamamlayır və şagirdi nəticəyə addım-addım yaxınlaşdırır."
        ]
      },
      {
        id: 3,
        title: "3. Öyrənmə vəziyyətinin izlənilməsi",
        lookFor: "Şagirdlərin öyrənmə vəziyyəti və çətinlikləri dərs boyu izlənilirmi? Müəllim müşahidə və yoxlama nəticələrinə əsasən təlimi uyğunlaşdırır, alternativ izah və fərdi dəstək verir, nəticəni yenidən yoxlayırmı?",
        levels: [
          "Formativ qiymətləndirmə aparılmır və şagirdlərin anlayıb-anlamadığı sistemli yoxlanılmır.",
          "Bəzi şagirdlərin çətinlikləri müəyyən edilir; problem əsasən ümumi izah və ya əlavə nümunə ilə həll olunur.",
          "Öyrənmə vəziyyəti izlənilir, çətinliklər aşkar edilir; müəllim müşahidəyə əsasən ehtiyac yaranarsa alternativ izah verir və ya fərdi dəstək göstərir, dərsin sonunda refleksiya aparılır.",
          "Öyrənmə vəziyyəti və çətinliklər vaxtında müəyyən edilir; təlim uyğunlaşdırılır; alternativ izah və fərdi dəstək verilir; nəticə yenidən yoxlanılır. Refleksiya aparılır."
        ]
      },
      {
        id: 4,
        title: "4. Əks-əlaqənin keyfiyyəti",
        lookFor: "Əks-əlaqə vaxtında və konkret verilirmi? Güclü və inkişaf etdirilməli tərəflər, növbəti addım göstərilirmi? Şagird rəyə əsasən işini düzəldir və müəllim yenidən yoxlayırmı?",
        levels: [
          "Əks-əlaqə yoxdur və ya yalnız qiymət/bal formasındadır; şagirdin inkişafına istiqamət vermir.",
          "Əks-əlaqə əsasən ümumidir; səhv göstərilə bilər, lakin növbəti addım aydın deyil.",
          "Əks-əlaqə vaxtında, konkret və təlim nəticəsinə uyğundur; güclü və inkişaf etdirilməli tərəflər göstərilir.",
          "Əks-əlaqə mütəmadi və fərdiləşdirilmişdir; konkret növbəti addım göstərilir; şagird rəyə əsasən işini düzəldir və müəllim düzəlişi yenidən yoxlayır."
        ]
      },
      {
        id: 5,
        title: "5. Təlim nəticəsi və qiymətləndirmə meyarlarının təqdim edilməsi",
        lookFor: "Təlim nəticəsi və qiymətləndirmə meyarları şagirdlərlə paylaşılırmı və aydın izah edilirmi?",
        levels: [
          "Təlim nəticəsi və qiymətləndirmə meyarları təqdim olunmur və ya şagirdlərə aydın deyil.",
          "Təlim nəticəsi təqdim edilir, lakin elan səviyyəsində qalır.",
          "Təlim nəticəsi və ya qiymətləndirmə meyarları paylaşılır və aydın izah edilir.",
          "Təlim nəticəsi və qiymətləndirmə meyarları şagirdlərlə paylaşılır, aydın izah edilir və dərs boyu onlara istinad edilir."
        ]
      },
      {
        id: 6,
        title: "6. Diferensial yanaşma",
        lookFor: "Fərqli ehtiyac, səviyyə və öyrənmə tərzləri nəzərə alınırmı? Müxtəlif səviyyəli tapşırıqlar, fərqli fəaliyyətlər və alternativ resurslar tətbiq edilirmi?",
        levels: [
          "Şagirdlərin fərqli ehtiyacları nəzərə alınmır və əlavə dəstək göstərilmir.",
          "Əsasən eyni tapşırıq verilir, ehtiyac yarananda bəzi şagirdlərə fərdi dəstək göstərilir.",
          "Təlim nəticəsinə uyğun müxtəlif səviyyəli tapşırıqlar və fərqli öyrənmə tərzlərinə uyğun fəaliyyətlər təqdim edilir.",
          "Fərqli ehtiyac, səviyyə və öyrənmə tərzləri nəzərə alınır; müxtəlif səviyyəli tapşırıqlar, fərqli fəaliyyətlər və alternativ resurslar tətbiq edilir."
        ]
      },
      {
        id: 7,
        title: "7. Sual-cavab və müzakirənin təşkili",
        lookFor: "Faktoloji və düşündürücü suallar, düşünmə vaxtı, şagirdlərin fikir və suallarını əsaslandırması, bir-birinin fikrinə münasibəti və yüksək idraki bacarıqların nümayişi müşahidə olunurmu?",
        levels: [
          "Yalnız yaddaşa əsaslanan suallar verilir; düşünmə vaxtı və müzakirə şəraiti yoxdur.",
          "Əsasən faktoloji suallar verilir; düşündürücü suallar azdır; düşünmə vaxtı və müzakirə epizodikdir.",
          "Faktoloji və düşündürücü suallar verilir; düşünmə vaxtı ayrılır; müzakirə və yüksək idraki bacarıqların inkişafına şərait yaradılır.",
          "Müzakirə effektiv təşkil olunur; şagirdlər sual verir, fikirlərini əsaslandırır, bir-birinin fikrinə münasibət bildirir və yüksək idraki bacarıqlar nümayiş etdirirlər."
        ]
      },
      {
        id: 8,
        title: "8. Qiymətləndirmə meyarları",
        lookFor: "Meyarlar təlim nəticəsinə uyğundurmu və dərs boyu sistemli istifadə edilirmi? Müəllim fəaliyyətləri meyarlara əsasən müşahidə edir və istiqamətləndirirmi?",
        levels: [
          "Meyarlar yoxdur, formaldır və ya dərsin gedişində istifadə edilmir.",
          "Meyarlardan müəyyən fəaliyyətlərdə istifadə olunur, lakin tətbiq epizodikdir.",
          "Meyarlar təlim nəticəsinə uyğundur və dərs boyu istifadə edilir; müəllim fəaliyyətləri meyarlara əsasən müşahidə edir və istiqamətləndirir.",
          "Meyarlar təlim nəticəsinə uyğundur və dərs boyu sistemli istifadə edilir; müəllim fəaliyyətləri meyarlara əsasən müşahidə edir və istiqamətləndirir."
        ]
      },
      {
        id: 9,
        title: "9. Sinifdə nizam-intizamın idarə olunması",
        lookFor: "Qayda və gözləntilər, proaktiv idarəetmə, şagirdlərin öz davranışlarını tənzimləməsi və fəaliyyətlərarası keçidlər müşahidə olunurmu?",
        levels: [
          "Qayda və prosedurlar müəyyən edilməyib və ya tətbiq olunmur; pozuntular tez-tez baş verir və dərsin gedişinə mane olur.",
          "Qayda və prosedurlar var, lakin tez-tez xatırladılır; nizam müəllim müdaxiləsindən asılıdır; keçidlərdə vaxt itkisi ola bilər.",
          "Qayda və prosedurlar uğurla tətbiq olunur; şagirdlərin əksəriyyəti riayət edir; pozuntular qısa xatırlatmalarla bərpa olunur.",
          "Qaydalar və gözləntilər əvvəlcədən aydındır; proaktiv idarəetmə tətbiq olunur; şagirdlər davranışlarını özləri tənzimləyir; keçidlər sürətli və sakitdir."
        ]
      },
      {
        id: 10,
        title: "10. Qarşılıqlı münasibətlər və ünsiyyət",
        lookFor: "Qarşılıqlı hörmət və əməkdaşlıq, şagirdlərin sərbəst fikir bildirməsi və digər fikirləri nəzərə alması, müəllimin dinləməsi və səhvləri öyrənmə fürsətinə çevirməsi müşahidə olunurmu?",
        levels: [
          "Mənfi ünsiyyət müşahidə olunur; sərbəst ifadəyə şərait yoxdur; əsasən müəllim monoloqu üstünlük təşkil edir.",
          "Nəzakətli ünsiyyət var, amma bütün şagirdlər cəlb olunmur; səhv cavablar üzərində iş məhduddur.",
          "Hörmət və etimada əsaslanan münasibətlər qurulur; şagirdlər sərbəst fikir bildirir; müəllim dinləyir və səhvlərə müsbət münasibət göstərir.",
          "Qarşılıqlı hörmət və əməkdaşlıq təmin olunur; şagirdlər sərbəst fikir bildirir, digər fikirləri nəzərə alır; müəllim dinləyir və səhvləri öyrənmə fürsətinə çevirir."
        ]
      },
      {
        id: 11,
        title: "11. Resurslardan səmərəli istifadə",
        lookFor: "Resurslardan məqsədyönlü və səmərəli istifadə olunurmu? Dərslik və əlavə resurslar mənimsəməyə kömək edirmi? Şagirdlər resurslardan aktiv istifadə edirmi?",
        levels: [
          "Resurslardan məqsədyönlü istifadə edilmir və ya istifadə formal xarakter daşıyır.",
          "Resurslardan istifadə olunur, lakin əsasən müəllim fəaliyyəti ilə məhdudlaşır.",
          "Dərslik və əlavə resurslardan səmərəli istifadə edilir; onlar mövzunun mənimsənilməsinə kömək edir.",
          "Müxtəlif resurslardan məqsədyönlü və səmərəli istifadə edilir; şagirdlər də resurslardan aktiv istifadə edir; resurslar öyrənməni gücləndirir."
        ]
      }
    ];


    // =========================================================================
    // HƏR MEYAR ÜZRƏ KURİKULUM ƏSASLI HAZIR RƏYLƏR (1-2: İnkişaf | 3-4: Güclü tərəf)
    // =========================================================================
    const CURRICULUM_REMARKS = {
      1: {
        low: [
          "Gündəlik dərs planı SMART təlim nəticələrinə uyğun tərtib edilməlidir.",
          "Planlaşdırmada vaxt bölgüsü və fəaliyyətlərin məntiqi ardıcıllığı qorunmalıdır.",
          "Fərqli səviyyəli şagirdlər üçün alternativ fəaliyyət və resurslar planlaşdırılmalıdır."
        ],
        high: [
          "Dərs kurikulum standartlarına və təlim nəticəsinə uyğun sistemli planlaşdırılıb.",
          "Planla dərsin real gedişi tam uzlaşır, fəaliyyətlər məntiqi ardıcıllıqla qurulub.",
          "Müxtəlif ehtiyaclar üçün alternativ resurs və tapşırıqlar əvvəlcədən hazırlanıb."
        ]
      },
      2: {
        low: [
          "Seçilən fəaliyyətlər birbaşa dərsin təlim nəticəsinə yönəldilməlidir.",
          "Məqsəddənkənar və vaxt aparan ümumi tapşırıqlar azaldılmalıdır.",
          "Tapşırıqlar şagirdi addım-addım təlim nəticəsinə çatdıracaq şəkildə qurulmalıdır."
        ],
        high: [
          "Bütün təlim fəaliyyətləri birbaşa təlim nəticəsinə xidmət edir və bir-birini tamamlayır.",
          "Tapşırıqlar sadədən mürəkkəbə doğru məntiqi ardıcıllıqla tətbiq olunub.",
          "Dərsin ümumi istiqaməti və məqsədyönlülüyü bütün mərhələlərdə qorunub."
        ]
      },
      3: {
        low: [
          "Dərs boyu sistemli formativ qiymətləndirmə alətlərindən (çıxış bileti, işıqfor və s.) istifadə edilməlidir.",
          "Çətinlik çəkən şagirdlər vaxtında müəyyən edilib alternativ izah verilməlidir.",
          "Dərsin sonunda öyrənməni yoxlayan qısa refleksiya mərhələsi təşkil olunmalıdır."
        ],
        high: [
          "Şagirdlərin öyrənmə vəziyyəti dərs boyu fasiləsiz izlənilir və çətinliklərə dərhal reaksiya verilir.",
          "Müşahidə nəticələrinə əsasən təlim çevik uyğunlaşdırılır və fərdi dəstək göstərilir.",
          "Dərsin sonunda effektiv refleksiya aparılaraq mənimsəmə səviyyəsi yoxlanılıb."
        ]
      },
      4: {
        low: [
          "Əks-əlaqə yalnız ümumi tərif və ya bal deyil, konkret inkişaf istiqaməti verməlidir.",
          "Şagirdə səhvini düzəltmək üçün aydın növbəti addım göstərilməlidir.",
          "Verilən rəydən sonra şagirdin düzəlişi yenidən yoxlanılmalıdır."
        ],
        high: [
          "Əks-əlaqə vaxtında, konstruktiv və təlim nəticəsinə uyğun şəkildə verilir.",
          "Şagirdlərin güclü tərəfləri və inkişaf etdirilməli məqamları konkret göstərilir.",
          "Fərdiləşdirilmiş rəy əsasında şagirdlər işlərini təkmilləşdirir və müəllim bunu izləyir."
        ]
      },
      5: {
        low: [
          "Təlim nəticəsi və qiymətləndirmə meyarları dərsin əvvəlində şagirdlərə aydın izah edilməlidir.",
          "Təlim nəticəsi sadəcə elan edilməməli, dərs boyu ona istinad olunmalıdır.",
          "Meyarlar şagirdlərin başa düşəcəyi sadə və konkret dildə təqdim edilməlidir."
        ],
        high: [
          "Təlim nəticəsi və qiymətləndirmə meyarları dərsin əvvəlində paylaşılıb və aydın izah edilib.",
          "Dərsin gedişində fəaliyyətlər zamanı təlim nəticəsinə mütəmadi istinad olunur.",
          "Şagirdlər dərsin sonunda hansı bacarığa yiyələnəcəklərini aydın dərk edirlər."
        ]
      },
      6: {
        low: [
          "Şagirdlərin fərqli öyrənmə səviyyələrinə uyğun (asan, orta, çətin) diferensial tapşırıqlar hazırlanmalıdır.",
          "Öyrənmə çətinliyi olan şagirdlər üçün əlavə dəstək və yönləndirici kartlar tətbiq edilməlidir.",
          "Yüksək nəticəli şagirdlər üçün əlavə yaradıcı və tədqiqat xarakterli tapşırıqlar verilməlidir."
        ],
        high: [
          "Şagirdlərin fərqli ehtiyac, səviyyə və öyrənmə tərzləri dərsdə uğurla nəzərə alınıb.",
          "Təlim nəticəsinə uyğun müxtəlif səviyyəli tapşırıqlar və alternativ resurslar tətbiq edilib.",
          "Həm dəstəyə ehtiyacı olan, həm də sürətli öyrənən şagirdlər prosesə aktiv cəlb olunub."
        ]
      },
      7: {
        low: [
          "Yalnız faktoloji deyil, Blum taksonomiyasının yuxarı mərhələlərinə (təhlil, dəyərləndirmə) aid suallar verilməlidir.",
          "Suallardan sonra şagirdlərə kifayət qədər düşünmə vaxtı (3–5 saniyə) ayrılmalıdır.",
          "Şagirdlərin bir-birinin fikrinə münasibət bildirməsi və əsaslandırması təşviq edilməlidir."
        ],
        high: [
          "Faktoloji və düşündürücü (açıq) suallar balanslı şəkildə tətbiq olunur.",
          "Şagirdlərə düşünmə vaxtı verilir, fikirlərini əsaslandırmaq üçün müzakirə mühiti yaradılır.",
          "Müzakirə zamanı yüksək idraki bacarıqlar və qarşılıqlı fikir mübadiləsi müşahidə olunur."
        ]
      },
      8: {
        low: [
          "Qiymətləndirmə meyarları təlim nəticəsinə tam uyğunlaşdırılmalı və dərs boyu tətbiq edilməlidir.",
          "Şagird fəaliyyətləri subyektiv deyil, əvvəlcədən müəyyən edilmiş meyarlarla ölçülməlidir.",
          "Özünüqiymətləndirmə və qarşılıqlı qiymətləndirmə üsullarından istifadə genişləndirilməlidir."
        ],
        high: [
          "Qiymətləndirmə meyarları təlim nəticəsinə tam uyğundur və dərs boyu sistemli istifadə edilir.",
          "Müəllim şagird fəaliyyətlərini meyarlara əsasən müşahidə edir və düzgün istiqamətləndirir.",
          "Qiymətləndirmə prosesi şəffaf, obyektiv və inkişafyönümlü şəkildə qurulub."
        ]
      },
      9: {
        low: [
          "Sinif qaydaları və gözləntilər aydın müəyyənləşdirilməli və ardıcıl tətbiq olunmalıdır.",
          "Fəaliyyətlərarası keçidlərdə vaxt itkisini azaltmaq üçün proaktiv idarəetmə tətbiq edilməlidir.",
          "Şagirdlərin öz davranışlarını tənzimləməsi üçün müsbət motivasiya üsulları artırılmalıdır."
        ],
        high: [
          "Sinifdə qaydalar və gözləntilər aydındır, proaktiv idarəetmə uğurla tətbiq olunur.",
          "Fəaliyyətlərarası keçidlər sürətli, sakit və vaxt itkisi olmadan həyata keçirilir.",
          "Şagirdlər öz davranışlarını məsuliyyətlə tənzimləyir, işgüzar öyrənmə mühiti qorunur."
        ]
      },
      10: {
        low: [
          "Müəllim monoloqu azaldılmalı, bütün şagirdlərin sərbəst fikir bildirməsinə şərait yaradılmalıdır.",
          "Səhv cavablara tənqidi deyil, öyrənmə fürsəti kimi yanaşılmalıdır.",
          "Sinifdə əməkdaşlıq və qarşılıqlı hörmətə əsaslanan ünsiyyət mühiti gücləndirilməlidir."
        ],
        high: [
          "Sinifdə qarşılıqlı hörmət, etimad və əməkdaşlıq atmosferi yüksək səviyyədə təmin olunub.",
          "Şagirdlər sərbəst fikir bildirir, müəllim onları diqqətlə dinləyir və dəstəkləyir.",
          "Səhv cavablar peşəkarlıqla öyrənmə fürsətinə çevrilir."
        ]
      },
      11: {
        low: [
          "Dərsliklə yanaşı mövzunun mənimsənilməsini asanlaşdıran əyani və rəqəmsal resurslardan istifadə edilməlidir.",
          "Resurslar yalnız müəllim tərəfindən deyil, şagirdlərin aktiv istifadəsi üçün təqdim olunmalıdır.",
          "İKT və əlavə vəsaitlər formal deyil, təlim nəticəsinə xidmət edəcək şəkildə seçilməlidir."
        ],
        high: [
          "Dərslik, əyani və rəqəmsal resurslardan məqsədyönlü və səmərəli istifadə edilir.",
          "Şagirdlər təlim resurslarından aktiv şəkildə yararlanır, bu da mənimsəməni gücləndirir.",
          "Seçilmiş resurslar dərsin mövzusuna və yaş səviyyəsinə tam uyğundur."
        ]
      }
    };


    // =========================================================================
    // HƏR MEYARIN "MÜŞAHİDƏ QEYDİ / KONKRET NÜMUNƏ" SAHƏSİ ÜÇÜN HAZIR ŞABLONLAR
    // =========================================================================
    const OBSERVATION_NOTE_TEMPLATES = {
      1: [
        "Gündəlik icmalda SMART təlim nəticəsi və qiymətləndirmə meyarları aydın yazılıb.",
        "Dərsin mərhələləri (motivasiya, tədqiqat, tətbiq, refleksiya) vaxt bölgüsünə uyğun icra edildi.",
        "Fərqli səviyyəli şagirdlər üçün əlavə iş vərəqləri əvvəlcədən hazırlanmışdı.",
        "Planla dərsin real gedişi arasında vaxt uyğunsuzluğu müşahidə olundu."
      ],
      2: [
        "Seçilmiş tapşırıqlar birbaşa dərsin təlim nəticəsinə xidmət etdi.",
        "Fəaliyyətlər sadədən mürəkkəbə doğru məntiqi ardıcıllıqla quruldu.",
        "Qrup və cütlərlə iş mərhələsi mövzunun mənimsənilməsini gücləndirdi.",
        "Bəzi tapşırıqlar təlim nəticəsindən kənar və ümumi xarakter daşıyırdı."
      ],
      3: [
        "Müəllim dərs boyu sinfi gəzərək şagirdlərin yazı işlərini yerində yoxladı.",
        "Çətinlik çəkən şagirdlərə əlavə nümunə və fərdi yönləndirici izah verildi.",
        "Dərsin sonunda 'Çıxış bileti' / qısa sual-cavab ilə refleksiya aparıldı.",
        "Formativ yoxlama epizodik aparıldı, bütün şagirdlərin anlaması yoxlanılmadı."
      ],
      4: [
        "Şagirdlərə yalnız 'afərin' deyil, konkret nəyi düzgün etdikləri bildirildi.",
        "Səhv cavab zamanı şagirdə növbəti addım göstərildi və düzəliş yenidən yoxlanıldı.",
        "Əks-əlaqə konstruktiv, həvəsləndirici və təlim nəticəsinə uyğun idi.",
        "Əks-əlaqə əsasən ümumi xarakter daşıdı, növbəti inkişaf addımı göstərilmədi."
      ],
      5: [
        "Təlim nəticəsi və meyarlar lövhədə yazılaraq şagirdlərə aydın izah edildi.",
        "Dərsin gedişində tapşırıqlar zamanı qiymətləndirmə meyarlarına istinad olundu.",
        "Təlim nəticəsi yalnız dərsin əvvəlində elan edildi, sonradan xatırladılmadı.",
        "Təlim nəticəsi və meyarlar şagirdlərlə paylaşılmadı."
      ],
      6: [
        "Asan, orta və çətin səviyyəli diferensial tapşırıq vərəqləri tətbiq edildi.",
        "Öyrənmə çətinliyi olan şagirdlərə fərdi dəstək və vizual sxemlər təqdim olundu.",
        "Sürətli öyrənən şagirdlər üçün əlavə yaradıcı tapşırıq verildi.",
        "Bütün sinfə eyni səviyyəli tapşırıq verildi, fərqli ehtiyaclar nəzərə alınmadı."
      ],
      7: [
        "Faktoloji suallarla yanaşı açıq və düşündürücü (təhlil/dəyərləndirmə) suallar verildi.",
        "Suallardan sonra şagirdlərə 3–5 saniyə düşünmə vaxtı ayrıldı.",
        "Şagirdlər öz cavablarını əsaslandırdı və yoldaşlarının fikrinə münasibət bildirdi.",
        "Əsasən yaddaşa əsaslanan qapalı suallar üstünlük təşkil etdi."
      ],
      8: [
        "Qiymətləndirmə meyarları təlim nəticəsinə uyğun idi və dərs boyu tətbiq olundu.",
        "Şagirdlərin özünüqiymətləndirmə və qarşılıqlı qiymətləndirmə bacarıqları təşviq edildi.",
        "Meyarlar yalnız dərsin sonunda formal şəkildə istifadə olundu.",
        "Qiymətləndirmə meyarları dərsin gedişində tətbiq edilmədi."
      ],
      9: [
        "Sinif qaydaları aydındır, şagirdlər öz davranışlarını sərbəst tənzimləyir.",
        "Fəaliyyətlərarası keçidlər sakit, nizamlı və vaxt itkisi olmadan baş tutdu.",
        "Kiçik intizam pozuntuları müəllimin qısa və proaktiv xatırlatması ilə aradan qaldırıldı.",
        "Keçidlərdə səs-küy və vaxt itkisi müşahidə olundu."
      ],
      10: [
        "Sinifdə qarşılıqlı hörmət, etimad və əməkdaşlıq mühiti yüksək idi.",
        "Şagirdlər səhv etməkdən çəkinmədən sərbəst fikir bildirdilər.",
        "Müəllim şagirdləri səbrlə dinlədi və səhvləri öyrənmə fürsətinə çevirdi.",
        "Dərsdə əsasən müəllim monoloqu üstünlük təşkil etdi, passiv şagirdlər cəlb olunmadı."
      ],
      11: [
        "Dərslik, iş vərəqləri və əyani vəsaitlərdən məqsədyönlü istifadə edildi.",
        "Ağıllı lövhə / İKT resursları mövzunun əyani mənimsənilməsinə kömək etdi.",
        "Şagirdlər təlim resurslarından özləri aktiv şəkildə istifadə etdilər.",
        "Yalnız dərslikdən istifadə olundu, əlavə əyani resurs tətbiq edilmədi."
      ]
    };

    // =========================================================================
    // YEKUN 3 BÖLMƏ ÜÇÜN KURİKULUM ƏSASLI 5 HAZIR ŞABLON CAVAB
    // =========================================================================
    const FINAL_SECTION_TEMPLATES = {
      strengths: [
        "Dərs kurikulum standartlarına və SMART təlim nəticələrinə uyğun sistemli şəkildə planlaşdırılıb və icra edilib.",
        "Sinifdə yüksək öyrənmə mühiti, qarşılıqlı hörmət, əməkdaşlıq və şagird fəallığı təmin olunub.",
        "Fəaliyyətlər məntiqi ardıcıllıqla qurulub, faktoloji və düşündürücü (açıq) suallar balanslı tətbiq edilib.",
        "Dərs boyu formativ müşahidə aparılıb, şagirdlərə vaxtında və konstruktiv əks-əlaqə verilib.",
        "Dərslik, əyani və rəqəmsal resurslardan məqsədyönlü istifadə olunaraq mövzunun mənimsənilməsi gücləndirilib."
      ],
      improvements: [
        "Diferensial yanaşmanın gücləndirilməsi: fərqli səviyyəli (asan, orta, çətin) tapşırıq və dəstək kartlarının tətbiqi tövsiyə olunur.",
        "Formativ əks-əlaqənin keyfiyyətinin artırılması: şagirdə konkret növbəti addımın göstərilməsi və düzəlişin yenidən yoxlanılması.",
        "Blum taksonomiyasının yuxarı mərhələlərinə (təhlil, dəyərləndirmə, yaratma) aid düşündürücü sualların və düşünmə vaxtının artırılması.",
        "Təlim nəticəsi və qiymətləndirmə meyarlarının dərsin əvvəlində aydın izah edilməsi və dərs boyu onlara istinad olunması.",
        "Fəaliyyətlərarası keçidlərdə vaxtın səmərəli idarə olunması və dərsin sonunda sistemli refleksiya mərhələsinin təşkili."
      ],
      nextFocus: [
        "Növbəti müşahidədə diferensial tapşırıqların tətbiqi və zəif şagirdlərə fərdi dəstəyin səmərəliliyi izləniləcək.",
        "Növbəti dərsdə şagirdlərə verilən konstruktiv əks-əlaqə və həmin rəy əsasında şagirdin işini düzəltməsi yoxlanılacaq.",
        "Növbəti müşahidədə açıq/düşündürücü sualların sayı, düşünmə vaxtı və şagirdlərarası müzakirənin təşkili diqqət mərkəzində olacaq.",
        "Növbəti dərsdə formativ qiymətləndirmə alətlərindən (çıxış bileti, meyar cədvəli və s.) sistemli istifadə qiymətləndiriləcək.",
        "Növbəti müşahidədə bütün şagirdlərin (xüsusilə passiv şagirdlərin) dərsə aktiv cəlb olunması və resurslardan istifadəsi yoxlanılacaq."
      ]
    };

    const DEMO_OBSERVATIONS = [
      {
        id: "demo-1",
        school_id: "cehri_2",
        observer_name: "Məktəb Direktoru",
        observer_role: "direktor",
        teacher_name: "Əliyeva Sevinc",
        grade: "5A",
        subject: "Riyaziyyat",
        topic: "Adi kəsrlər",
        lesson_date: "2026-12-18",
        lesson_hour: "2-ci saat",
        rubric_scores: {
          1: { score: 4, note: "Gündəlik plan və alternativ tapşırıqlar hazır idi." },
          2: { score: 4, note: "Fəaliyyətlər ardıcıl şəkildə nəticəyə xidmət etdi." },
          3: { score: 3, note: "Lövhədə və yerində yoxlama aparıldı." },
          4: { score: 3, note: "Konkret şifahi rəy verildi." },
          5: { score: 4, note: "Təlim nəticəsi lövhədə qeyd olunub izah edildi." },
          6: { score: 3, note: "2 səviyyəli iş vərəqi paylandı." },
          7: { score: 4, note: "Düşündürücü suallara 5 saniyə gözləmə vaxtı verildi." },
          8: { score: 3, note: "Meyarlar dərsin gedişində istifadə olundu." },
          9: { score: 4, note: "Sakit və işgüzar mühit qorundu." },
          10: { score: 4, note: "Səhv cavablar öyrənmə fürsətinə çevrildi." },
          11: { score: 3, note: "Dərslik və kəsr kartlarından istifadə edildi." }
        },
        total_score: 89,
        strengths: "Şagird fəallığı, dərsin ardıcıl planlaşdırılması və müsbət sinif atmosferi.",
        improvements: "Diferensial tapşırıqlarda zəif qruplar üçün əlavə vizual dəstək artırıla bilər.",
        next_focus: "Şagirdlərin əks-əlaqə əsasında öz səhvlərini yenidən düzəltməsi."
      },
      {
        id: "demo-2",
        school_id: "cehri_2",
        observer_name: "Dərs Müdiri",
        observer_role: "ders_mudiri",
        teacher_name: "Məmmədov Elçin",
        grade: "9B",
        subject: "Riyaziyyat",
        topic: "Kvadrat tənliklər",
        lesson_date: "2026-12-20",
        lesson_hour: "3-cü saat",
        rubric_scores: {
          1: { score: 3, note: "Plan uyğundur." },
          2: { score: 3, note: "Əsas tapşırıqlar mövzuya uyğundur." },
          3: { score: 3, note: "Yoxlama aparılır." },
          4: { score: 2, note: "Əks-əlaqə daha konkret ola bilər." },
          5: { score: 3, note: "Nəticə elan edildi." },
          6: { score: 2, note: "Eyni səviyyəli tapşırıqlar verildi." },
          7: { score: 3, note: "Müzakirə təşkil olundu." },
          8: { score: 3, note: "Meyarlar tətbiq edildi." },
          9: { score: 4, note: "Nizam-intizam yüksəkdir." },
          10: { score: 4, note: "Hörmətli ünsiyyət." },
          11: { score: 3, note: "Dərslik və lövhə." }
        },
        total_score: 75,
        strengths: "Fənn üzrə dərin bilik və sinfin düzgün idarə olunması.",
        improvements: "Diferensial yanaşma və formativ əks-əlaqənin gücləndirilməsi.",
        next_focus: "Müxtəlif səviyyəli tapşırıqların tətbiqi."
      },
      {
        id: "demo-3",
        school_id: "gulsenabad",
        observer_name: "Məktəb Direktoru",
        observer_role: "direktor",
        teacher_name: "Hüseynova Leyla",
        grade: "8A",
        subject: "Azərbaycan dili",
        topic: "Cümlə üzvləri",
        lesson_date: "2026-12-19",
        lesson_hour: "2-ci saat",
        rubric_scores: {
          1: { score: 4, note: "" }, 2: { score: 4, note: "" }, 3: { score: 3, note: "" },
          4: { score: 3, note: "" }, 5: { score: 4, note: "" }, 6: { score: 3, note: "" },
          7: { score: 4, note: "" }, 8: { score: 3, note: "" }, 9: { score: 4, note: "" },
          10: { score: 4, note: "" }, 11: { score: 3, note: "" }
        },
        total_score: 89,
        strengths: "Şagirdlərin fəal müzakirəsi və aydın təlim nəticəsi.",
        improvements: "Əlavə iş vərəqlərinin sayı artırıla bilər.",
        next_focus: "Fərdi əks-əlaqənin yazılı verilməsi."
      },
      {
        id: "demo-4",
        school_id: "araz",
        observer_name: "Dərs Müdiri",
        observer_role: "ders_mudiri",
        teacher_name: "Quliyev Kamran",
        grade: "7A",
        subject: "Fizika",
        topic: "Təzyiq. Paskal qanunu",
        lesson_date: "2026-12-21",
        lesson_hour: "4-cü saat",
        rubric_scores: {
          1: { score: 3, note: "" }, 2: { score: 3, note: "" }, 3: { score: 3, note: "" },
          4: { score: 3, note: "" }, 5: { score: 3, note: "" }, 6: { score: 2, note: "" },
          7: { score: 3, note: "" }, 8: { score: 3, note: "" }, 9: { score: 4, note: "" },
          10: { score: 4, note: "" }, 11: { score: 4, note: "Əyani təcrübə nümayiş etdirildi." }
        },
        total_score: 80,
        strengths: "Əyani təcrübənin nümayişi şagirdlərin marağını artırdı.",
        improvements: "Diferensial tapşırıqların tətbiqi gücləndirilməlidir.",
        next_focus: "Meyarlara əsaslanan formativ yoxlama."
      }
    ];

    const getSchoolObj = (id) => SCHOOLS.find((s) => s.id === id) || (id === "babek_seher" ? SCHOOLS.find((s) => s.id === "babek_seher_1") : undefined);
    const getSchoolName = (id) => getSchoolObj(id)?.name || id;
    const getRoleLabel = (role) => {
      if (role === "rts_mudir") return "Babək RTŞ (Mərkəz)";
      if (role === "direktor") return "Məktəb Direktoru";
      if (role === "ders_mudiri") return "Dərs Müdiri";
      return role;
    };

    const AZ_MONTHS = {
      "01": "Yanvar", "02": "Fevral", "03": "Mart", "04": "Aprel",
      "05": "May", "06": "İyun", "07": "İyul", "08": "Avqust",
      "09": "Sentyabr", "10": "Oktyabr", "11": "Noyabr", "12": "Dekabr"
    };

    const formatMonthLabel = (ym) => {
      if (!ym || ym === "all") return "Bütün aylar";
      const [y, m] = ym.split("-");
      return `${AZ_MONTHS[m] || m} ${y}`;
    };

    const exportToExcel = (rows, sheetName, fileName) => {
      if (!rows || !rows.length) return;
      if (window.XLSX) {
        const ws = window.XLSX.utils.json_to_sheet(rows);
        const wb = window.XLSX.utils.book_new();
        window.XLSX.utils.book_append_sheet(wb, ws, sheetName.slice(0, 31));
        window.XLSX.writeFile(wb, `${fileName}.xlsx`);
      } else {
        // Offline CSV fallback with UTF-8 BOM for Excel
        const headers = Object.keys(rows[0]);
        const csvLines = [
          headers.join(";"),
          ...rows.map((r) => headers.map((h) => `"${String(r[h] ?? "").replace(/"/g, '""')}"`).join(";"))
        ];
        const blob = new Blob(["\uFEFF" + csvLines.join("\n")], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${fileName}.csv`;
        a.click();
        URL.revokeObjectURL(url);
      }
    };

    const exportObsToWord = (obs) => {
      const rowsHtml = ARTI_CRITERIA.map((c) => {
        const sc = obs.rubric_scores?.[c.id]?.score || 0;
        const sumRem = obs.rubric_scores?.[c.id]?.summaryRemark || "";
        const nt = [sumRem, obs.rubric_scores?.[c.id]?.note].filter(Boolean).join(" | ") || "—";
        return `<tr>
          <td style="border:1px solid #000;padding:6px;">${c.title}</td>
          <td style="border:1px solid #000;padding:6px;text-align:center;font-weight:bold;">${sc ? sc + " / 4" : "—"}</td>
          <td style="border:1px solid #000;padding:6px;">${nt}</td>
        </tr>`;
      }).join("");

      const docHtml = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
      <head><meta charset="utf-8"><title>ARTI Musahide</title></head>
      <body style="font-family:Inter,Calibri,Arial,sans-serif;font-size:11pt;">
        <div style="text-align:center;border-bottom:2px solid #000;padding-bottom:8px;margin-bottom:12px;">
          <div style="font-weight:bold;font-size:12pt;">AZƏRBAYCAN RESPUBLİKASININ TƏHSİL İNSTİTUTU (ARTİ)</div>
          <div style="font-weight:bold;font-size:13pt;margin-top:4px;">Dərs müşahidəsi və inkişaf istiqamətləri üzrə RUBRİK – MÜŞAHİDƏ FORMASI</div>
        </div>
        <table style="width:100%;border-collapse:collapse;margin-bottom:12px;font-size:10.5pt;">
          <tr>
            <td style="border:1px solid #000;padding:5px;font-weight:bold;width:22%;">Müəllimin adı:</td>
            <td style="border:1px solid #000;padding:5px;width:28%;">${obs.teacher_name}</td>
            <td style="border:1px solid #000;padding:5px;font-weight:bold;width:22%;">Sinif / Saat:</td>
            <td style="border:1px solid #000;padding:5px;width:28%;">${obs.grade} (${obs.lesson_hour})</td>
          </tr>
          <tr>
            <td style="border:1px solid #000;padding:5px;font-weight:bold;">Məktəb / Sektor:</td>
            <td style="border:1px solid #000;padding:5px;">${getSchoolName(obs.school_id)} (Babək)</td>
            <td style="border:1px solid #000;padding:5px;font-weight:bold;">Fənn:</td>
            <td style="border:1px solid #000;padding:5px;">${obs.subject}</td>
          </tr>
          <tr>
            <td style="border:1px solid #000;padding:5px;font-weight:bold;">Müşahidəçi:</td>
            <td style="border:1px solid #000;padding:5px;">${obs.observer_name} (${getRoleLabel(obs.observer_role)})</td>
            <td style="border:1px solid #000;padding:5px;font-weight:bold;">Tarix:</td>
            <td style="border:1px solid #000;padding:5px;">${obs.lesson_date}</td>
          </tr>
          <tr>
            <td style="border:1px solid #000;padding:5px;font-weight:bold;">Dərsin mövzusu:</td>
            <td colspan="3" style="border:1px solid #000;padding:5px;">${obs.topic}</td>
          </tr>
        </table>
        <div style="font-weight:bold;margin-bottom:6px;">Müşahidənin yekun qeydləri (Ümumi bal: ${obs.total_score} / 100)</div>
        <table style="width:100%;border-collapse:collapse;margin-bottom:12px;font-size:10pt;">
          <tr style="background:#f3f4f6;">
            <th style="border:1px solid #000;padding:6px;text-align:left;width:40%;">Meyar</th>
            <th style="border:1px solid #000;padding:6px;text-align:center;width:15%;">Seçim (1-4)</th>
            <th style="border:1px solid #000;padding:6px;text-align:left;width:45%;">Müşahidə qeydi / Kurikulum rəyi</th>
          </tr>
          ${rowsHtml}
        </table>
        <div style="border:1px solid #000;padding:10px;font-size:10.5pt;">
          <p><b>Ümumi güclü tərəflər:</b> ${obs.strengths || "—"}</p>
          <p><b>İnkişaf etdirilməsi tövsiyə olunan istiqamətlər:</b> ${obs.improvements || "—"}</p>
          <p><b>Növbəti müşahidə üçün əsas diqqət nöqtəsi:</b> ${obs.next_focus || "—"}</p>
        </div>
        <table style="width:100%;margin-top:28px;font-size:10.5pt;">
          <tr>
            <td>Müşahidəçinin imzası: _____________________</td>
            <td style="text-align:right;">Müəllimin imzası: _____________________</td>
          </tr>
        </table>
      </body></html>`;

      const blob = new Blob(["\uFEFF" + docHtml], { type: "application/msword;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `ARTI_${obs.teacher_name.replace(/\s+/g, "_")}_${obs.lesson_date}.doc`;
      a.click();
      URL.revokeObjectURL(url);
    };

    // =========================================================================
    // TECHNICAL SVG ICON SET (Green Deck Minimal Stroke & Solid Icons)
    // =========================================================================
    const Icon = ({ name, size = 18, className = "" }) => {
      const p = {
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 2,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        className: `shrink-0 ${className}`
      };
      switch (name) {
        case "play":
          return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={`shrink-0 ${className}`}><polygon points="6 3 20 12 6 21 6 3" /></svg>;
        case "gauge":
          return <svg {...p}><path d="m12 14 4-4" /><path d="M3.34 19a10 10 0 1 1 17.32 0" /></svg>;
        case "activity":
          return <svg {...p}><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>;
        case "home":
          return <svg {...p}><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>;
        case "alert":
          return <svg {...p}><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>;
        case "checkCircle":
          return <svg {...p}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>;
        case "check":
          return <svg {...p}><polyline points="20 6 9 17 4 12" /></svg>;
        case "building":
          return <svg {...p}><rect x="4" y="2" width="16" height="20" rx="2" /><path d="M9 22v-4h6v4" /><path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01" /></svg>;
        case "user":
          return <svg {...p}><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>;
        case "phone":
          return <svg {...p}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>;
        case "shield":
          return <svg {...p}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>;
        case "info":
          return <svg {...p}><circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" /></svg>;
        case "plus":
          return <svg {...p}><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>;
        case "folder":
          return <svg {...p}><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" /></svg>;
        case "download":
          return <svg {...p}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>;
        case "printer":
          return <svg {...p}><polyline points="6 9 6 2 18 2 18 9" /><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><rect x="6" y="14" width="12" height="8" /></svg>;
        case "fileText":
          return <svg {...p}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /></svg>;
        case "eye":
          return <svg {...p}><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>;
        case "edit":
          return <svg {...p}><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" /></svg>;
        case "trash":
          return <svg {...p}><polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></svg>;
        case "search":
          return <svg {...p}><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>;
        case "logout":
          return <svg {...p}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></svg>;
        case "sliders":
          return <svg {...p}><line x1="4" y1="21" x2="4" y2="14" /><line x1="4" y1="10" x2="4" y2="3" /><line x1="12" y1="21" x2="12" y2="12" /><line x1="12" y1="8" x2="12" y2="3" /><line x1="20" y1="21" x2="20" y2="16" /><line x1="20" y1="12" x2="20" y2="3" /><line x1="1" y1="14" x2="7" y2="14" /><line x1="9" y1="8" x2="15" y2="8" /><line x1="17" y1="16" x2="23" y2="16" /></svg>;
        case "chevronDown":
          return <svg {...p}><polyline points="6 9 12 15 18 9" /></svg>;
        case "x":
          return <svg {...p}><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>;
        case "arrowRight":
          return <svg {...p}><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>;
        case "sun":
          return <svg {...p}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" /></svg>;
        case "moon":
          return <svg {...p}><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></svg>;
        case "users":
          return <svg {...p}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>;
        case "upload":
          return <svg {...p}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" /></svg>;
        case "eduCap":
          return (
            <svg {...p} strokeWidth={1.75}>
              <path d="M22 8.5 12 4 2 8.5l10 4.5 10-4.5Z" />
              <path d="M6 10.5v4.5c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-4.5" />
              <path d="M2 18.5c2.8-1 6.2-1 10 0 3.8-1 7.2-1 10 0" />
              <path d="M22 8.5v5" />
            </svg>
          );
        case "menu":
          return <svg {...p}><line x1="4" y1="7" x2="20" y2="7" /><line x1="4" y1="12" x2="20" y2="12" /><line x1="4" y1="17" x2="20" y2="17" /></svg>;
        default:
          return null;
      }
    };

    // =========================================================================
    // ROUNDED LIQUID GLASS SELECT DROPDOWN (Replaces all native <select> menus)
    // =========================================================================
    function GlassSelect({ value, options, onChange, headerTitle, placeholder = "Seçin...", className = "", menuWidthClass = "left-0 right-0", optionTextClass = "!text-xs", onOpenChange }) {
      const [open, setOpen] = useState(false);
      const toggle = (next) => {
        setOpen(next);
        if (onOpenChange) onOpenChange(next);
      };
      const normalized = options.map((opt) =>
        typeof opt === "string" ? { value: opt, label: opt } : opt
      );
      const activeOpt = normalized.find((o) => o.value === value);

      return (
        <div className={`relative ${open ? "z-50" : ""} ${className}`}>
          <div className="relative z-40">
            <button
              type="button"
              onClick={() => toggle(!open)}
              className={`gd-input flex items-center justify-between gap-2 text-left cursor-pointer ${open ? "!border-[#0A84FF] ring-2 ring-[#0A84FF]/20" : ""
                }`}
            >
              <span className="truncate">{activeOpt ? activeOpt.label : placeholder}</span>
              <Icon name="chevronDown" size={15} className={`text-[#A7A7A7] shrink-0 transition ${open ? "rotate-180 text-[#0A84FF]" : ""}`} />
            </button>
          </div>
          {open && (
            <>
              <div className="fixed inset-0 z-30" onMouseDown={() => toggle(false)} />
              <div className={`m3-menu absolute ${menuWidthClass} mt-1.5 z-50 !p-0 overflow-hidden flex flex-col`}>
                {headerTitle && (
                  <div className="m3-menu-header shrink-0">
                    <span className="truncate">{headerTitle}</span>
                    <button type="button" onClick={() => toggle(false)} className="opacity-75 hover:opacity-100 px-1 font-bold">✕</button>
                  </div>
                )}
                <div className="max-h-64 overflow-y-auto p-1.5 space-y-0.5">
                  {normalized.map((opt) => {
                    const selected = opt.value === value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onMouseDown={(e) => {
                          e.preventDefault();
                          onChange(opt.value);
                          toggle(false);
                        }}
                        className={`m3-menu-item !py-2 ${optionTextClass} ${selected ? "m3-menu-item-active" : ""}`}
                      >
                        <span className="truncate leading-snug">{opt.label}</span>
                        {selected && <Icon name="check" size={14} />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </div>
      );
    }

    // =========================================================================
    // CIRCULAR SCORE RING (Green Deck Tokens: #1DB954 / #F59B23 / #E22134)
    // =========================================================================
    function ScoreRing({ score, max = 100, size = 60 }) {
      const pct = Math.min(100, Math.max(0, Math.round((score / max) * 100)));
      const r = (size - 10) / 2;
      const circ = 2 * Math.PI * r;
      const offset = circ - (pct / 100) * circ;
      const color = pct >= 80 ? "#1DB954" : pct >= 65 ? "#F59B23" : pct > 0 ? "#E22134" : "#535353";

      return (
        <div className="relative flex items-center justify-center shrink-0" style={{ width: size, height: size }}>
          <svg width={size} height={size} className="-rotate-90">
            <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#282828" strokeWidth="5" />
            <circle
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke={color}
              strokeWidth="5"
              strokeDasharray={circ}
              strokeDashoffset={offset}
              strokeLinecap="round"
              style={{ transition: "stroke-dashoffset 0.35s ease" }}
            />
          </svg>
          <div className="absolute text-center leading-none">
            <div className="gd-mono text-sm font-bold text-white">{score}</div>
            <div className="gd-mono text-[9px] text-[#A7A7A7] mt-0.5">/{max}</div>
          </div>
        </div>
      );
    }

    // =========================================================================
    // SMOOTH SVG AREA CHART (Green Deck: #1DB954 curve + subtle green glow, #282828 grid)
    // =========================================================================
    function AreaTrendChart({ data, maxVal = 4, unit = "/ 4.0", emptyText = "Qrafik üçün məlumat yoxdur." }) {
      const [hoveredIdx, setHoveredIdx] = useState(null);

      if (!data || data.length === 0) {
        return (
          <div className="h-56 flex flex-col items-center justify-center text-[#A7A7A7] bg-[#121212] rounded-[8px] text-sm gap-2">
            <Icon name="activity" size={22} className="text-[#535353]" />
            <span>{emptyText}</span>
          </div>
        );
      }

      const W = 720;
      const H = 192;
      const padL = 38;
      const padR = 16;
      const padT = 14;
      const padB = 28;
      const plotW = W - padL - padR;
      const plotH = H - padT - padB;

      const coords = data.map((d, i) => {
        const x = data.length === 1 ? padL + plotW / 2 : padL + (i / (data.length - 1)) * plotW;
        const clamped = Math.max(0, Math.min(maxVal, Number(d.value) || 0));
        const y = padT + plotH - (clamped / maxVal) * plotH;
        return { x, y, ...d, value: clamped };
      });

      const buildSmoothPath = (pts) => {
        if (pts.length === 1) return `M ${pts[0].x} ${pts[0].y}`;
        let d = `M ${pts[0].x} ${pts[0].y}`;
        for (let i = 0; i < pts.length - 1; i++) {
          const p0 = pts[i === 0 ? i : i - 1];
          const p1 = pts[i];
          const p2 = pts[i + 1];
          const p3 = pts[i + 2 < pts.length ? i + 2 : i + 1];
          const cp1x = p1.x + (p2.x - p0.x) / 6;
          const cp1y = Math.max(padT, Math.min(padT + plotH, p1.y + (p2.y - p0.y) / 6));
          const cp2x = p2.x - (p3.x - p1.x) / 6;
          const cp2y = Math.max(padT, Math.min(padT + plotH, p2.y - (p3.y - p1.y) / 6));
          d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`;
        }
        return d;
      };

      const linePath = buildSmoothPath(coords);
      const areaPath =
        coords.length > 1
          ? `${linePath} L ${coords[coords.length - 1].x} ${padT + plotH} L ${coords[0].x} ${padT + plotH} Z`
          : "";

      const yTicks = [0, 0.25, 0.5, 0.75, 1].map((t) => ({
        val: maxVal === 4 ? (t * 4).toFixed(1) : Math.round(t * maxVal),
        y: padT + plotH - t * plotH
      }));

      const activePoint = hoveredIdx !== null ? coords[hoveredIdx] : null;
      const gradId = `gdAreaGrad_${maxVal}`;

      return (
        <div className="relative w-full">
          <div
            className="h-8 mb-2.5 px-3 rounded-[6px] bg-[#282828] flex items-center justify-between gap-3 text-xs"
            style={{ boxShadow: activePoint ? "0 4px 12px rgba(0,0,0,0.4)" : "none" }}
          >
            {activePoint ? (
              <>
                <span className="text-white font-medium truncate">{activePoint.fullLabel || activePoint.label}</span>
                <span className="gd-mono font-bold text-[#1DB954] shrink-0">
                  {maxVal === 4 ? activePoint.value.toFixed(2) : activePoint.value} {unit}
                </span>
              </>
            ) : (
              <span className="text-[#A7A7A7]">Ətraflı baxmaq üçün qrafikdəki nöqtənin üzərinə gəlin</span>
            )}
          </div>
          <div className="w-full overflow-x-auto no-scrollbar">
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full min-w-[420px] h-auto select-none">
              <defs>
                <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1DB954" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#181818" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {yTicks.map((tk, i) => (
                <g key={i}>
                  <line
                    x1={padL}
                    y1={tk.y}
                    x2={W - padR}
                    y2={tk.y}
                    stroke="#282828"
                    strokeWidth="1"
                  />
                  <text x={padL - 8} y={tk.y + 4} textAnchor="end" fill="#A7A7A7" fontSize="11" className="gd-mono">
                    {tk.val}
                  </text>
                </g>
              ))}

              {areaPath && <path d={areaPath} fill={`url(#${gradId})`} />}

              <path
                d={linePath}
                fill="none"
                stroke="#1DB954"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {coords.map((pt, idx) => {
                const isHover = hoveredIdx === idx;
                const isLow = (pt.value / maxVal) < 0.65 && pt.value > 0;
                const dotColor = isLow ? "#E22134" : "#1DB954";
                return (
                  <g
                    key={idx}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onMouseLeave={() => setHoveredIdx(null)}
                    onClick={() => setHoveredIdx(idx === hoveredIdx ? null : idx)}
                  >
                    {isHover && (
                      <line x1={pt.x} y1={padT} x2={pt.x} y2={padT + plotH} stroke="#535353" strokeWidth="1" />
                    )}
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isHover ? 6 : 3.5}
                      fill="#121212"
                      stroke={dotColor}
                      strokeWidth={isHover ? 3 : 2}
                    />
                    <circle cx={pt.x} cy={pt.y} r="14" fill="transparent" />
                    <text
                      x={pt.x}
                      y={H - 10}
                      textAnchor="middle"
                      fill={isHover ? "#FFFFFF" : "#A7A7A7"}
                      fontSize="11"
                      className="gd-mono"
                    >
                      {pt.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      );
    }

    // =========================================================================
    // LOGIN & REGISTRATION SCREEN (Green Deck Dark-First Minimalist Architecture)
    // =========================================================================
    function LoginScreen({ onLogin, isAdminRoute = false, canInstall = false, onInstall, lightMode = false, onToggleTheme }) {
      const configured = isSupabaseConfigured();
      const [authTab, setAuthTab] = useState("login"); // login | register
      const [selectedRole, setSelectedRole] = useState(isAdminRoute ? "rts_mudir" : "direktor");
      const [selectedSchool, setSelectedSchool] = useState(() => {
        const saved = localStorage.getItem("babek_last_school");
        return saved && SCHOOLS.some((s) => s.id === saved) ? saved : "babek_seher_1";
      });
      const [schoolSearch, setSchoolSearch] = useState("");

      const [phone, setPhone] = useState("");
      const [firstName, setFirstName] = useState("");
      const [lastName, setLastName] = useState("");
      const [password, setPassword] = useState("");
      const [confirmPassword, setConfirmPassword] = useState("");

      const [loading, setLoading] = useState(false);
      const [error, setError] = useState("");

      const filteredSchools = useMemo(() => {
        if (!schoolSearch.trim()) return SCHOOLS;
        const q = schoolSearch.toLowerCase();
        return SCHOOLS.filter((s) => s.name.toLowerCase().includes(q));
      }, [schoolSearch]);

      const getLocalUsers = () => {
        try {
          return JSON.parse(localStorage.getItem("babek_utis_users_v1") || "[]");
        } catch {
          return [];
        }
      };

      const saveLocalUsers = (list) => {
        localStorage.setItem("babek_utis_users_v1", JSON.stringify(list));
      };

      const handleRegister = async (e) => {
        e.preventDefault();
        setError("");

        const cleanPhone = phone.replace(/\D/g, "");
        if (cleanPhone.length < 7) {
          setError("Zəhmət olmasa düzgün telefon nömrəsi daxil edin (məs: 0501234567).");
          return;
        }
        if (!firstName.trim() || !lastName.trim()) {
          setError("Zəhmət olmasa ad və soyadınızı ayrı-ayrılıqda daxil edin.");
          return;
        }
        if (password.length < 6) {
          setError("Şifrə ən azı 6 simvoldan ibarət olmalıdır.");
          return;
        }
        if (password !== confirmPassword) {
          setError("Şifrələr uyğun gəlmir.");
          return;
        }

        const combinedFullName = `${firstName.trim()} ${lastName.trim()}`;

        setLoading(true);
        try {
          if (configured) {
            const sb = getSupabaseClient();
            const virtualEmail = `tel_${cleanPhone}@babek.edu`;
            const { data, error: signUpErr } = await sb.auth.signUp({
              email: virtualEmail,
              password
            });
            if (signUpErr) throw new Error("Qeydiyyat xətası: " + signUpErr.message);
            if (data?.user) {
              const { error: profErr } = await sb.from("profiles").upsert([{
                id: data.user.id,
                full_name: combinedFullName,
                role: selectedRole,
                school_id: selectedRole === "rts_mudir" ? null : selectedSchool
              }]);
              if (profErr) throw new Error("Profil yaradılarkən xəta: " + profErr.message);
              onLogin({
                id: data.user.id,
                full_name: combinedFullName,
                role: selectedRole,
                school_id: selectedRole === "rts_mudir" ? null : selectedSchool,
                phone: cleanPhone,
                mode: "cloud"
              });
            }
          } else {
            const users = getLocalUsers();
            if (users.some((u) => u.phone === cleanPhone || u.utis_code === cleanPhone)) {
              throw new Error("Bu telefon nömrəsi artıq qeydiyyatdan keçib. 'Giriş' bölməsindən daxil olun.");
            }
            const newUser = {
              id: "tel-" + cleanPhone + "-" + Date.now(),
              phone: cleanPhone,
              password,
              full_name: combinedFullName,
              role: selectedRole,
              school_id: selectedRole === "rts_mudir" ? null : selectedSchool,
              mode: "local"
            };
            saveLocalUsers([...users, newUser]);
            if (selectedRole !== "rts_mudir") localStorage.setItem("babek_last_school", selectedSchool);
            onLogin(newUser);
          }
        } catch (err) {
          setError(err.message);
        } finally {
          setLoading(false);
        }
      };

      const handleLogin = async (e) => {
        e.preventDefault();
        setError("");
        const cleanInput = phone.trim();
        const cleanDigits = cleanInput.replace(/\D/g, "");
        if (!cleanInput || !password) {
          setError("Telefon nömrəsi və şifrəni daxil edin.");
          return;
        }

        setLoading(true);
        try {
          if (configured) {
            const sb = getSupabaseClient();
            const loginEmail = cleanInput.includes("@")
              ? cleanInput
              : `tel_${cleanDigits}@babek.edu`;
            const { data, error: authErr } = await sb.auth.signInWithPassword({
              email: loginEmail,
              password
            });
            if (authErr) throw new Error("Telefon nömrəsi və ya şifrə yanlışdır.");
            const { data: profile, error: profErr } = await sb
              .from("profiles")
              .select("*")
              .eq("id", data.user.id)
              .single();
            if (profErr || !profile) throw new Error("İstifadəçi profili bazada tapılmadı.");
            if (isAdminRoute && profile.role !== "rts_mudir") {
              await sb.auth.signOut();
              throw new Error("Bu bölmə yalnız Babək RTŞ (Mərkəz) səlahiyyətli istifadəçiləri üçündür.");
            }
            if (!isAdminRoute && profile.role === "rts_mudir") {
              await sb.auth.signOut();
              throw new Error("Babək RTŞ hesabları üçün /admin ünvanından daxil olun.");
            }
            onLogin({ ...profile, phone: cleanDigits, mode: "cloud" });
          } else {
            const users = getLocalUsers();
            const found = users.find(
              (u) => ((u.phone || u.utis_code || "").toLowerCase() === cleanDigits.toLowerCase()) && u.password === password
            );
            if (!found) {
              throw new Error("Telefon nömrəsi və ya şifrə yanlışdır. İlk dəfə daxil olursunuzsa, 'Qeydiyyat' bölməsindən qeydiyyatdan keçin.");
            }
            onLogin({ ...found, mode: "local" });
          }
        } catch (err) {
          setError(err.message);
        } finally {
          setLoading(false);
        }
      };

      return (
        <div className="min-h-screen text-white flex flex-col items-center justify-center p-4 sm:p-6 relative">
          <button
            type="button"
            onClick={onToggleTheme}
            className="gd-btn-secondary !px-3 !h-8 !text-xs fixed top-4 right-4 z-20"
            title={lightMode ? "Qaranlıq rejim" : "İşıqlı rejim"}
          >
            <Icon name={lightMode ? "moon" : "sun"} size={14} />
            <span>{lightMode ? "Qaranlıq" : "İşıqlı"}</span>
          </button>
          <div className={`w-full transition-all duration-200 space-y-5 ${authTab === "register" ? "max-w-[780px]" : "max-w-[460px]"}`}>
            {/* Brand Header */}
            <div className="text-center space-y-2">
              <img
                src="/logo.png"
                alt="Babək RTŞ • ARTİ Monitoring"
                className="h-24 sm:h-28 w-auto mx-auto object-contain drop-shadow-[0_4px_14px_rgba(23,105,170,0.24)]"
              />
              <div className="gd-overline text-[#B3B3B3]">
                Babək RTŞ
              </div>
              <h1 className="text-[28px] sm:text-[32px] leading-[36px] font-bold tracking-[-0.02em] text-white">
                {isAdminRoute ? "Babək RTŞ • Admin" : "ARTİ Dərs Müşahidəsi"}
              </h1>
              <p className="text-xs sm:text-sm text-[#A7A7A7]">
                {isAdminRoute
                  ? "Mərkəzi rayon monitorinq və hesabatlılıq paneli"
                  : "37 ümumtəhsil məktəbi üzrə elektron dərs dinləmə sistemi"}
              </p>
            </div>

            {/* Level 1 Surface Auth Card (#181818, 8px radius, no border) */}
            <div className="gd-card p-5 sm:p-7 space-y-5">
              {/* Pill Filter Chips for Auth Mode (#FFFFFF active with #000000 text per Green Deck spec) */}
              <div className="flex items-center justify-center gap-2 max-w-[360px] mx-auto w-full">
                <button
                  type="button"
                  onClick={() => { setAuthTab("login"); setError(""); }}
                  className={`gd-chip flex-1 py-2 text-center font-bold ${authTab === "login" ? "gd-chip-active" : ""}`}
                >
                  Giriş
                </button>
                <button
                  type="button"
                  onClick={() => { setAuthTab("register"); setError(""); }}
                  className={`gd-chip flex-1 py-2 text-center font-bold ${authTab === "register" ? "gd-chip-active" : ""}`}
                >
                  Qeydiyyat
                </button>
              </div>

              {error && (
                <div className="p-3.5 rounded-[4px] bg-[#E22134]/15 text-[#E22134] text-xs font-medium flex items-start gap-2.5">
                  <Icon name="alert" size={16} className="mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              {authTab === "login" && (
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label className="text-xs font-bold text-white block mb-2">Telefon nömrəsi</label>
                    <input
                      type="tel"
                      required
                      placeholder="0501234567"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="gd-input gd-mono"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-white block mb-2">Şifrə</label>
                    <input
                      type="password"
                      required
                      placeholder="Şifrənizi daxil edin"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="gd-input"
                    />
                  </div>
                  <div className="pt-1">
                    <button type="submit" disabled={loading} className="gd-btn-primary w-full !h-10">
                      {loading ? "YOXLANILIR..." : "DAXİL OL"}
                    </button>
                  </div>
                  <div className="text-center text-xs text-[#A7A7A7] pt-2">
                    Hesabınız yoxdur?{" "}
                    <button
                      type="button"
                      onClick={() => { setAuthTab("register"); setError(""); }}
                      className="text-white font-bold hover:text-[#1DB954] underline transition"
                    >
                      İlk qeydiyyatdan keçin
                    </button>
                  </div>
                </form>
              )}

              {authTab === "register" && (
                <form onSubmit={handleRegister} className="space-y-4">
                  {/* Row 1: Vəzifə + Telefon nömrəsi yan-yana */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
                    {!isAdminRoute && (
                      <div>
                        <label className="text-xs font-bold text-white block mb-1.5">Vəzifəniz</label>
                        <div className="flex gap-2">
                          {[
                            { id: "direktor", label: "Məktəb Direktoru" },
                            { id: "ders_mudiri", label: "Dərs Müdiri" }
                          ].map((r) => {
                            const active = selectedRole === r.id;
                            return (
                              <button
                                key={r.id}
                                type="button"
                                onClick={() => setSelectedRole(r.id)}
                                className={`gd-chip flex-1 h-[36px] text-center font-bold ${active ? "gd-chip-active" : ""}`}
                              >
                                {r.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    <div className={isAdminRoute ? "md:col-span-2" : ""}>
                      <label className="text-xs font-bold text-white block mb-1.5">Telefon nömrəsi</label>
                      <input
                        type="tel"
                        required
                        placeholder="0501234567"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="gd-input gd-mono"
                      />
                    </div>
                  </div>

                  {/* Row 2: Məktəb axtar + Məktəb seçimi yan-yana */}
                  {!isAdminRoute && selectedRole !== "rts_mudir" && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-bold text-white block mb-1.5">Məktəb axtar</label>
                        <div className="relative">
                          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#B3B3B3]">
                            <Icon name="search" size={16} />
                          </span>
                          <input
                            type="text"
                            placeholder="Məktəb adı yazın..."
                            value={schoolSearch}
                            onChange={(e) => setSchoolSearch(e.target.value)}
                            className="gd-input !pl-10"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="text-xs font-bold text-white block mb-1.5">Məktəbiniz ({SCHOOLS.length} məktəb)</label>
                        <GlassSelect
                          value={selectedSchool}
                          onChange={(val) => setSelectedSchool(val)}
                          headerTitle={`Məktəblər (${filteredSchools.length})`}
                          options={filteredSchools.map((s) => ({
                            value: s.id,
                            label: `${s.name}${s.type === "umumi_orta" ? " (Ümumi orta • 1-9)" : ""}`
                          }))}
                        />
                      </div>
                    </div>
                  )}

                  {/* Row 3: Ad + Soyad yan-yana */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-white block mb-1.5">Ad</label>
                      <input
                        type="text"
                        required
                        placeholder="Adınızı daxil edin"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className="gd-input"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-white block mb-2">Soyad</label>
                      <input
                        type="text"
                        required
                        placeholder="Soyadınızı daxil edin"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        className="gd-input"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-bold text-white block mb-2">Şifrə</label>
                      <input
                        type="password"
                        required
                        placeholder="Ən azı 6 simvol"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="gd-input"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-white block mb-2">Təkrar şifrə</label>
                      <input
                        type="password"
                        required
                        placeholder="Şifrəni təkrarlayın"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="gd-input"
                      />
                    </div>
                  </div>

                  <div className="pt-1">
                    <button type="submit" disabled={loading} className="gd-btn-primary w-full !h-10">
                      {loading ? "QEYDİYYAT APARILIR..." : "QEYDİYYATI TAMAMLA"}
                    </button>
                  </div>
                </form>
              )}
            </div>

            <div className="text-center space-y-2">
              {canInstall && (
                <button
                  type="button"
                  onClick={onInstall}
                  className="gd-btn-secondary !h-9 !px-5 !text-xs font-bold uppercase tracking-wider gap-2"
                >
                  <Icon name="download" size={14} />
                  <span>Tətbiqi Yüklə (PWA)</span>
                </button>
              )}
              <div className="text-[11px] text-[#A7A7A7]">
                Rəsmi Elektron Monitorinq Sistemi • ARTİ Rubrik Standartı
              </div>
              <SiteFooter compact />
            </div>
          </div>
        </div>
      );
    }

    function SiteFooter({ compact = false }) {
      return (
        <footer className={`w-full text-center ${compact ? "pt-3 mt-2 border-t border-white/10" : "max-w-[1440px] mx-auto px-4 sm:px-8 mt-10 pt-5 pb-4 border-t border-white/10"}`}>
          <div className="space-y-0.5 text-[11px] leading-relaxed text-[#8E8E93]">
            <div className="font-bold text-white/80">Layihənin müəllifi və dizayneri</div>
            <div className="font-semibold text-white">Rüstəmli Rəşad Kirman oğlu</div>
            <div>İdeya müəllifi · Tərtibatçı · Saytın dizayneri</div>
            <div className="gd-mono opacity-80">© 2026</div>
          </div>
        </footer>
      );
    }

    // =========================================================================
    // OFFICIAL PRINT VIEW (ARTİ FORM — Clean White A4 Paper)
    // =========================================================================
    function PrintReport({ obs }) {
      if (!obs) return null;
      return (
        <div className="print-only p-4 text-black text-xs leading-relaxed">
          <div className="text-center border-b-2 border-black pb-3 mb-4">
            <div className="font-bold text-sm">AZƏRBAYCAN RESPUBLİKASININ TƏHSİL İNSTİTUTU (ARTİ)</div>
            <div className="font-bold text-base mt-1">Dərs müşahidəsi və inkişaf istiqamətləri üzrə RUBRİK – MÜŞAHİDƏ FORMASI</div>
          </div>
          <table className="w-full border-collapse border border-black mb-4 text-xs">
            <tbody>
              <tr>
                <td className="border border-black p-1.5 font-semibold w-1/4">Müəllimin adı:</td>
                <td className="border border-black p-1.5 w-1/4">{obs.teacher_name}</td>
                <td className="border border-black p-1.5 font-semibold w-1/4">Sinif / Dərs saatı:</td>
                <td className="border border-black p-1.5 w-1/4">{obs.grade} ({obs.lesson_hour})</td>
              </tr>
              <tr>
                <td className="border border-black p-1.5 font-semibold">Məktəb / Sektor:</td>
                <td className="border border-black p-1.5">{getSchoolName(obs.school_id)} (Babək)</td>
                <td className="border border-black p-1.5 font-semibold">Fənn:</td>
                <td className="border border-black p-1.5">{obs.subject}</td>
              </tr>
              <tr>
                <td className="border border-black p-1.5 font-semibold">Müşahidəçi:</td>
                <td className="border border-black p-1.5">{obs.observer_name} ({getRoleLabel(obs.observer_role)})</td>
                <td className="border border-black p-1.5 font-semibold">Tarix:</td>
                <td className="border border-black p-1.5">{obs.lesson_date}</td>
              </tr>
              <tr>
                <td className="border border-black p-1.5 font-semibold">Dərsin mövzusu:</td>
                <td className="border border-black p-1.5" colSpan="3">{obs.topic}</td>
              </tr>
            </tbody>
          </table>

          <div className="font-bold text-sm mb-2">Müşahidənin yekun qeydləri (Ümumi bal: {obs.total_score} / 100)</div>
          <table className="w-full border-collapse border border-black mb-4 text-[11px]">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-black p-1.5 text-left w-5/12">Meyar</th>
                <th className="border border-black p-1.5 text-center w-2/12">Seçim (1-4)</th>
                <th className="border border-black p-1.5 text-left w-5/12">Müşahidə qeydi / Konkret nümunə</th>
              </tr>
            </thead>
            <tbody>
              {ARTI_CRITERIA.map((c) => {
                const sc = obs.rubric_scores?.[c.id]?.score || 0;
                const sumRem = obs.rubric_scores?.[c.id]?.summaryRemark || "";
                const nt = [sumRem, obs.rubric_scores?.[c.id]?.note].filter(Boolean).join(" | ") || "—";
                return (
                  <tr key={c.id} className="print-break-inside">
                    <td className="border border-black p-1.5 font-medium">{c.title}</td>
                    <td className="border border-black p-1.5 text-center font-bold">{sc ? `${sc} / 4` : "—"}</td>
                    <td className="border border-black p-1.5">{nt}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <div className="space-y-3 border border-black p-3">
            <div><span className="font-bold">Ümumi güclü tərəflər:</span> {obs.strengths || "—"}</div>
            <div><span className="font-bold">İnkişaf etdirilməsi tövsiyə olunan istiqamətlər:</span> {obs.improvements || "—"}</div>
            <div><span className="font-bold">Növbəti müşahidə üçün əsas diqqət nöqtəsi:</span> {obs.next_focus || "—"}</div>
          </div>

          <div className="mt-8 flex justify-between text-xs">
            <div>Müşahidəçinin imzası: _____________________</div>
            <div>Müəllimin imzası: _____________________</div>
          </div>
        </div>
      );
    }

    // =========================================================================
    // MONTHLY LISTENING CHART (Seqment Matris + Lollipop Xətti + Seçilmiş Ay Paneli)
    // =========================================================================
    const MLC_TONES = {
      emerald: {
        key: "emerald",
        label: "Yüksək",
        fill: "#065f46",
        bright: "#10b981",
        softBg: "rgba(6, 95, 70, 0.24)",
        softBgLight: "rgba(16, 185, 129, 0.14)",
        border: "rgba(16, 185, 129, 0.35)",
        glow: "0 0 18px rgba(16, 185, 129, 0.45)",
        textColor: "#34d399",
        textColorLight: "#059669",
      },
      blue: {
        key: "blue",
        label: "Stabil",
        fill: "#1e3a8a",
        bright: "#3b82f6",
        softBg: "rgba(30, 58, 138, 0.24)",
        softBgLight: "rgba(59, 130, 246, 0.14)",
        border: "rgba(59, 130, 246, 0.35)",
        glow: "0 0 18px rgba(59, 130, 246, 0.45)",
        textColor: "#60a5fa",
        textColorLight: "#1769AA",
      },
      red: {
        key: "red",
        label: "Diqqət",
        fill: "#7f1d1d",
        bright: "#ef4444",
        softBg: "rgba(127, 29, 29, 0.26)",
        softBgLight: "rgba(239, 68, 68, 0.12)",
        border: "rgba(239, 68, 68, 0.35)",
        glow: "0 0 18px rgba(239, 68, 68, 0.45)",
        textColor: "#f87171",
        textColorLight: "#dc2626",
      },
      empty: {
        key: "empty",
        label: "Məlumat yoxdur",
        fill: "#27272a",
        bright: "#52525b",
        softBg: "rgba(255, 255, 255, 0.04)",
        softBgLight: "rgba(82, 103, 125, 0.08)",
        border: "rgba(255, 255, 255, 0.09)",
        glow: "none",
        textColor: "#71717a",
        textColorLight: "#52677D",
      },
    };

    function getMlcTone(value, ratio, metric) {
      if (value <= 0) return MLC_TONES.empty;
      if (metric === "score") {
        if (ratio >= 0.75) return MLC_TONES.emerald;
        if (ratio >= 0.5) return MLC_TONES.blue;
        return MLC_TONES.red;
      }
      if (ratio >= 0.7) return MLC_TONES.emerald;
      if (ratio >= 0.4) return MLC_TONES.blue;
      return MLC_TONES.red;
    }

    function formatMlcNumber(n) {
      return Number.isInteger(n) ? String(n) : n.toFixed(1);
    }

    function buildMlcSmoothPath(points) {
      if (points.length === 0) return "";
      if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;
      let d = `M ${points[0].x} ${points[0].y}`;
      for (let i = 1; i < points.length; i++) {
        const prev = points[i - 1];
        const curr = points[i];
        const cpX = (prev.x + curr.x) / 2;
        d += ` C ${cpX} ${prev.y}, ${cpX} ${curr.y}, ${curr.x} ${curr.y}`;
      }
      return d;
    }

    function MonthlyListeningChart({
      data,
      academicYear = "2026 - 2027 tədris ili",
      maxScore = 100,
      selectedMonth,
      onSelectMonth,
      lightMode = false,
    }) {
      const [metric, setMetric] = useState("count");
      const [view, setView] = useState("matrix");
      const [hoveredMonth, setHoveredMonth] = useState(null);

      const uid = React.useId().replace(/:/g, "");
      const lineGradId = `line-grad-${uid}`;
      const areaGradId = `area-grad-${uid}`;
      const glowFilterId = `dot-glow-${uid}`;

      const maxCount = useMemo(
        () => Math.max(...data.map((d) => d.count), 0),
        [data]
      );
      const visualMax = Math.max(maxCount, 5);

      const enriched = useMemo(() => {
        return data.map((item) => {
          const value = metric === "count" ? item.count : item.count > 0 ? item.avgScore : 0;
          const ratio =
            metric === "count"
              ? item.count / visualMax
              : item.count > 0 && maxScore > 0
                ? Math.min(Math.max(item.avgScore / maxScore, 0), 1)
                : 0;
          const tone = getMlcTone(value, ratio, metric);
          return { ...item, value, ratio, tone };
        });
      }, [data, metric, visualMax, maxScore]);

      const fallbackKey = useMemo(() => {
        const withData = enriched.filter((d) => d.count > 0);
        if (withData.length === 0) return enriched[0]?.key ?? null;
        return withData.reduce((best, curr) => (curr.value >= best.value ? curr : best)).key;
      }, [enriched]);

      const activeKey = hoveredMonth ?? selectedMonth ?? fallbackKey;
      const activeItem = enriched.find((d) => d.key === activeKey) ?? null;

      const handleToggleMonth = (key) => {
        onSelectMonth(selectedMonth === key ? null : key);
      };

      const svgW = 720;
      const svgH = 250;
      const padX = 44;
      const padTop = 38;
      const baseY = 204;
      const usableH = baseY - padTop;
      const usableW = svgW - padX * 2;
      const stepX = enriched.length > 1 ? usableW / (enriched.length - 1) : 0;

      const points = enriched.map((item, idx) => ({
        ...item,
        x: enriched.length > 1 ? padX + idx * stepX : svgW / 2,
        y: item.value > 0 ? baseY - item.ratio * usableH : baseY,
      }));

      const linePath = buildMlcSmoothPath(points);
      const areaPath =
        points.length > 1
          ? `${linePath} L ${points[points.length - 1].x} ${baseY} L ${points[0].x} ${baseY} Z`
          : "";

      const ringSize = 114;
      const strokeW = 9;
      const radius = (ringSize - strokeW) / 2;
      const circumference = 2 * Math.PI * radius;
      const ringRatio = activeItem ? activeItem.ratio : 0;
      const dashOffset = circumference * (1 - ringRatio);

      const TOTAL_SEGMENTS = 10;

      return (
        <section
          className={`w-full overflow-hidden rounded-3xl p-4 sm:p-5 transition-colors ${
            lightMode
              ? "gd-card text-[#263B53]"
              : "border border-white/10 bg-[#09090b] text-zinc-100 shadow-2xl"
          }`}
        >
          {/* Başlıq və idarəetmə */}
          <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                  Aylıq Dinləmə Dinamikası
                </h2>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    lightMode
                      ? "border border-[#C8DDF0] bg-[#EAF4FF] text-[#1769AA]"
                      : "border border-white/10 bg-white/[0.04] text-zinc-400"
                  }`}
                >
                  {academicYear}
                </span>
              </div>
              <p className={`mt-1 text-xs ${lightMode ? "text-[#52677D]" : "text-zinc-500"}`}>
                Rənglər nəticəyə görə avtomatik dəyişir — filtrləmək üçün aya klikləyin
              </p>
            </div>

            {/* Segmented Controls */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div
                className={`inline-flex rounded-xl p-1 ${
                  lightMode
                    ? "border border-[#C8DDF0] bg-[#EAF4FF]"
                    : "border border-white/10 bg-white/[0.04]"
                }`}
              >
                {[
                  { id: "count", label: "Dinləmə sayı" },
                  { id: "score", label: "Orta bal" },
                ].map((opt) => {
                  const isActive = metric === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setMetric(opt.id)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                        isActive
                          ? lightMode
                            ? "bg-white text-[#1769AA] font-semibold shadow-sm ring-1 ring-[#C8DDF0]"
                            : "bg-zinc-800 text-white shadow-sm ring-1 ring-white/10"
                          : lightMode
                            ? "text-[#52677D] hover:text-[#263B53]"
                            : "text-zinc-400 hover:text-zinc-200"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              <div
                className={`inline-flex rounded-xl p-1 ${
                  lightMode
                    ? "border border-[#C8DDF0] bg-[#EAF4FF]"
                    : "border border-white/10 bg-white/[0.04]"
                }`}
              >
                {[
                  { id: "matrix", label: "Seqment Matris" },
                  { id: "lollipop", label: "Lollipop Xətti" },
                ].map((opt) => {
                  const isActive = view === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setView(opt.id)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                        isActive
                          ? lightMode
                            ? "bg-white text-[#1769AA] font-semibold shadow-sm ring-1 ring-[#C8DDF0]"
                            : "bg-zinc-800 text-white shadow-sm ring-1 ring-white/10"
                          : lightMode
                            ? "text-[#52677D] hover:text-[#263B53]"
                            : "text-zinc-400 hover:text-zinc-200"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bento Grid: 70% Qrafik / 30% Seçilmiş Ay Paneli */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            {/* Sol Qrafik Sahəsi */}
            <div
              className={`relative flex flex-col justify-between rounded-2xl p-4 min-w-0 lg:col-span-8 ${
                lightMode
                  ? "border border-[#C8DDF0] bg-[#F7FBFF]"
                  : "border border-white/10 bg-[#111114]"
              }`}
            >
              {/* Rəng izahı */}
              <div className={`mb-4 flex flex-wrap items-center gap-4 text-[11px] ${lightMode ? "text-[#52677D]" : "text-zinc-400"}`}>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#10b981] shadow-[0_0_8px_#10b981]" />
                  Yüksək
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#3b82f6] shadow-[0_0_8px_#3b82f6]" />
                  Stabil
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#ef4444] shadow-[0_0_8px_#ef4444]" />
                  Diqqət
                </span>
              </div>

              {enriched.length === 0 ? (
                <div className={`flex h-[240px] items-center justify-center text-sm ${lightMode ? "text-[#52677D]" : "text-zinc-500"}`}>
                  Göstəriləcək aylıq məlumat yoxdur.
                </div>
              ) : view === "matrix" ? (
                /* 1) SEQMENT MATRİS */
                <div className="relative overflow-x-auto no-scrollbar">
                  <div className="pointer-events-none absolute inset-x-0 top-8 bottom-[34px] flex flex-col justify-between">
                    {[0, 1, 2, 3].map((row) => (
                      <div
                        key={row}
                        className={`w-full border-t border-dashed ${
                          lightMode ? "border-[#C8DDF0]" : "border-white/[0.06]"
                        }`}
                      />
                    ))}
                  </div>

                  <div
                    className="relative grid gap-1 sm:gap-1.5 min-w-[300px]"
                    style={{ gridTemplateColumns: `repeat(${enriched.length}, minmax(0, 1fr))` }}
                  >
                    {enriched.map((item) => {
                      const isSelected = selectedMonth === item.key;
                      const isActive = activeKey === item.key;
                      const filledCount =
                        item.value > 0
                          ? Math.max(1, Math.round(item.ratio * TOTAL_SEGMENTS))
                          : 0;
                      const toneText = lightMode ? item.tone.textColorLight : item.tone.textColor;

                      return (
                        <button
                          key={item.key}
                          type="button"
                          onMouseEnter={() => setHoveredMonth(item.key)}
                          onMouseLeave={() => setHoveredMonth(null)}
                          onClick={() => handleToggleMonth(item.key)}
                          className="group flex flex-col items-center py-2 px-0.5 transition-colors focus:outline-none"
                        >
                          <span
                            className="h-4 leading-4 mb-2 text-[11px] font-semibold tabular-nums transition-colors"
                            style={{ color: item.value > 0 ? toneText : lightMode ? "#94A3B8" : "#52525b" }}
                          >
                            {item.value > 0 ? formatMlcNumber(item.value) : "0"}
                          </span>

                          <div className="flex h-[176px] w-full max-w-[30px] flex-col-reverse items-center justify-start gap-1.5">
                            {item.value <= 0 ? (
                              <span
                                className={`mb-0.5 h-1 w-4 rounded-full transition-colors ${
                                  lightMode
                                    ? "bg-[#CBD5E1] group-hover:bg-[#94A3B8]"
                                    : "bg-white/10 group-hover:bg-white/25"
                                }`}
                              />
                            ) : (
                              Array.from({ length: filledCount }).map((_, segIdx) => {
                                const isTop = segIdx === filledCount - 1;
                                const segOpacity = 0.65 + (segIdx / Math.max(filledCount, 1)) * 0.35;
                                return (
                                  <span
                                    key={segIdx}
                                    className="h-3 w-full rounded-full border transition-all duration-300"
                                    style={{
                                      background: isTop
                                        ? `linear-gradient(180deg, ${item.tone.bright}, ${item.tone.fill})`
                                        : item.tone.fill,
                                      borderColor: isTop
                                        ? `${item.tone.bright}aa`
                                        : `${item.tone.bright}45`,
                                      opacity: isActive ? 1 : segOpacity,
                                      boxShadow: isTop
                                        ? isActive
                                          ? item.tone.glow
                                          : `0 0 10px ${item.tone.bright}55`
                                        : "none",
                                    }}
                                  />
                                );
                              })
                            )}
                          </div>

                          <div className="mt-2.5 flex flex-col items-center">
                            <span
                              className={`h-5 leading-5 inline-flex items-center rounded-full px-2 text-[11px] font-medium transition-all ${
                                isSelected
                                  ? lightMode
                                    ? "bg-[#DCEBFA] text-[#1769AA] font-bold ring-1 ring-[#8CBCE6]"
                                    : "bg-white/12 text-white font-semibold ring-1 ring-white/20"
                                  : isActive
                                    ? lightMode
                                      ? "bg-[#EAF4FF] text-[#1769AA] font-semibold"
                                      : "bg-white/[0.07] text-white"
                                    : lightMode
                                      ? "text-[#52677D] group-hover:text-[#263B53]"
                                      : "text-zinc-500 group-hover:text-zinc-200"
                              }`}
                            >
                              {item.key}
                            </span>
                            <span
                              className="mt-1 h-[2px] w-3 rounded-full transition-opacity"
                              style={{
                                backgroundColor: item.value > 0 ? item.tone.bright : lightMode ? "#1769AA" : "#60a5fa",
                                opacity: isSelected ? 1 : 0,
                                boxShadow: isSelected ? `0 0 6px ${item.value > 0 ? item.tone.bright : "#60a5fa"}` : "none",
                              }}
                            />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                /* 2) LOLLIPOP XƏTTİ */
                <div className="w-full overflow-x-auto">
                  <svg
                    viewBox={`0 0 ${svgW} ${svgH}`}
                    className="h-auto w-full min-w-[520px] select-none"
                    onMouseLeave={() => setHoveredMonth(null)}
                  >
                    <defs>
                      <linearGradient
                        id={lineGradId}
                        gradientUnits="userSpaceOnUse"
                        x1="0"
                        y1={baseY}
                        x2="0"
                        y2={padTop}
                      >
                        <stop offset="0%" stopColor="#ef4444" stopOpacity="0.65" />
                        <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.85" />
                        <stop offset="100%" stopColor="#10b981" stopOpacity="0.95" />
                      </linearGradient>

                      <linearGradient
                        id={areaGradId}
                        gradientUnits="userSpaceOnUse"
                        x1="0"
                        y1={padTop}
                        x2="0"
                        y2={baseY}
                      >
                        <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.18" />
                        <stop offset="100%" stopColor={lightMode ? "#F7FBFF" : "#09090b"} stopOpacity="0" />
                      </linearGradient>

                      <filter id={glowFilterId} x="-60%" y="-60%" width="220%" height="220%">
                        <feGaussianBlur stdDeviation="4" result="blur" />
                        <feMerge>
                          <feMergeNode in="blur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                    </defs>

                    {[0, 0.33, 0.66, 1].map((t) => {
                      const gy = baseY - t * usableH;
                      return (
                        <line
                          key={t}
                          x1={padX - 14}
                          y1={gy}
                          x2={svgW - padX + 14}
                          y2={gy}
                          stroke={lightMode ? "#C8DDF0" : "rgba(255,255,255,0.06)"}
                          strokeDasharray="4 5"
                          strokeWidth="1"
                        />
                      );
                    })}

                    {areaPath && <path d={areaPath} fill={`url(#${areaGradId})`} />}
                    {linePath && (
                      <path
                        d={linePath}
                        fill="none"
                        stroke={`url(#${lineGradId})`}
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                    )}

                    {points.map((p) => {
                      const isSelected = selectedMonth === p.key;
                      const isActive = activeKey === p.key;
                      const hitW = enriched.length > 1 ? stepX : 80;
                      const toneText = lightMode ? p.tone.textColorLight : p.tone.textColor;

                      return (
                        <g
                          key={p.key}
                          className="cursor-pointer"
                          onMouseEnter={() => setHoveredMonth(p.key)}
                          onClick={() => handleToggleMonth(p.key)}
                        >
                          <rect
                            x={p.x - hitW / 2}
                            y={padTop - 24}
                            width={hitW}
                            height={svgH - padTop + 20}
                            rx="10"
                            fill={
                              isSelected
                                ? lightMode
                                  ? "rgba(23,105,170,0.10)"
                                  : "rgba(255,255,255,0.045)"
                                : isActive
                                  ? lightMode
                                    ? "rgba(23,105,170,0.05)"
                                    : "rgba(255,255,255,0.02)"
                                  : "transparent"
                            }
                          />

                          {p.value > 0 && (
                            <line
                              x1={p.x}
                              y1={baseY}
                              x2={p.x}
                              y2={p.y}
                              stroke={p.tone.bright}
                              strokeOpacity={isActive ? 0.9 : 0.45}
                              strokeWidth={isActive ? 2.5 : 1.75}
                              strokeLinecap="round"
                            />
                          )}

                          {p.value <= 0 ? (
                            <circle
                              cx={p.x}
                              cy={baseY}
                              r={isActive ? 4 : 3}
                              fill={
                                lightMode
                                  ? isActive
                                    ? "#94A3B8"
                                    : "#CBD5E1"
                                  : isActive
                                    ? "rgba(255,255,255,0.4)"
                                    : "rgba(255,255,255,0.16)"
                              }
                            />
                          ) : (
                            <>
                              <circle
                                cx={p.x}
                                cy={p.y}
                                r={isActive ? 11 : 7.5}
                                fill={p.tone.bright}
                                fillOpacity={isActive ? 0.28 : 0.16}
                                filter={isActive ? `url(#${glowFilterId})` : undefined}
                              />
                              <circle
                                cx={p.x}
                                cy={p.y}
                                r={isActive ? 5.5 : 4.5}
                                fill={p.tone.bright}
                                stroke={lightMode ? "#FFFFFF" : "#09090b"}
                                strokeWidth="2"
                              />
                              <text
                                x={p.x}
                                y={p.y - 16}
                                textAnchor="middle"
                                fontSize="11"
                                fontWeight="600"
                                fill={toneText}
                              >
                                {formatMlcNumber(p.value)}
                              </text>
                            </>
                          )}

                          <text
                            x={p.x}
                            y={baseY + 26}
                            textAnchor="middle"
                            fontSize="11"
                            fontWeight={isSelected || isActive ? "600" : "500"}
                            fill={
                              isSelected || isActive
                                ? lightMode
                                  ? "#1769AA"
                                  : "#ffffff"
                                : lightMode
                                  ? "#52677D"
                                  : "#71717a"
                            }
                          >
                            {p.key}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              )}
            </div>

            {/* Sağ Panel: Canlı Seçilmiş Ay Paneli */}
            <aside
              className={`flex flex-col justify-between rounded-2xl p-4 min-w-0 lg:col-span-4 ${
                lightMode
                  ? "border border-[#C8DDF0] bg-[#F7FBFF]"
                  : "border border-white/10 bg-[#111114]"
              }`}
            >
              {activeItem ? (
                <>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className={`text-[11px] font-medium uppercase tracking-wider ${lightMode ? "text-[#52677D]" : "text-zinc-500"}`}>
                        Seçilmiş Ay Paneli
                      </span>
                      <h3 className="mt-1 text-xl font-semibold text-white">{activeItem.label}</h3>
                    </div>
                    <span
                      className="inline-flex shrink-0 items-center rounded-full border px-2.5 py-1 text-[11px] font-medium"
                      style={{
                        backgroundColor: lightMode ? activeItem.tone.softBgLight : activeItem.tone.softBg,
                        borderColor: activeItem.tone.border,
                        color: lightMode ? activeItem.tone.textColorLight : activeItem.tone.textColor,
                      }}
                    >
                      {activeItem.tone.label}
                    </span>
                  </div>

                  {/* Dairəvi SVG progress halqası */}
                  <div className="my-5 flex items-center justify-center">
                    <div className="relative flex items-center justify-center">
                      <svg width={ringSize} height={ringSize} className="-rotate-90 overflow-visible">
                        <circle
                          cx={ringSize / 2}
                          cy={ringSize / 2}
                          r={radius}
                          fill="none"
                          stroke={lightMode ? "#DCEBFA" : "rgba(255,255,255,0.07)"}
                          strokeWidth={strokeW}
                        />
                        <circle
                          cx={ringSize / 2}
                          cy={ringSize / 2}
                          r={radius}
                          fill="none"
                          stroke={activeItem.tone.bright}
                          strokeWidth={strokeW}
                          strokeLinecap="round"
                          strokeDasharray={circumference}
                          strokeDashoffset={dashOffset}
                          className="transition-all duration-500 ease-out"
                        />
                      </svg>
                      <div className="absolute flex flex-col items-center text-center">
                        <span className="text-2xl font-bold tabular-nums text-white">
                          {metric === "count"
                            ? activeItem.count
                            : activeItem.count > 0
                              ? formatMlcNumber(activeItem.avgScore)
                              : "—"}
                        </span>
                        <span className={`text-[10px] ${lightMode ? "text-[#52677D]" : "text-zinc-400"}`}>
                          {metric === "count" ? "Dinləmə" : "Orta bal"}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Metrik kartlar */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <div
                      className={`rounded-xl p-3 ${
                        lightMode
                          ? "border border-[#C8DDF0] bg-white"
                          : "border border-white/[0.07] bg-white/[0.03]"
                      }`}
                    >
                      <p className={`text-[11px] ${lightMode ? "text-[#52677D]" : "text-zinc-500"}`}>Dinləmə sayı</p>
                      <p className="mt-1 text-lg font-semibold tabular-nums text-white">
                        {activeItem.count}
                      </p>
                    </div>
                    <div
                      className={`rounded-xl p-3 ${
                        lightMode
                          ? "border border-[#C8DDF0] bg-white"
                          : "border border-white/[0.07] bg-white/[0.03]"
                      }`}
                    >
                      <p className={`text-[11px] ${lightMode ? "text-[#52677D]" : "text-zinc-500"}`}>Orta bal</p>
                      <p className="mt-1 text-lg font-semibold tabular-nums text-white">
                        {activeItem.count > 0 ? formatMlcNumber(activeItem.avgScore) : "—"}
                      </p>
                    </div>
                  </div>

                  {/* Filtr sıfırlama düyməsi */}
                  <div className="mt-4">
                    {selectedMonth ? (
                      <button
                        type="button"
                        onClick={() => onSelectMonth(null)}
                        className={`w-full rounded-xl px-3 py-2 text-xs font-medium transition-colors ${
                          lightMode
                            ? "border border-[#C8DDF0] bg-[#DCEBFA] text-[#1769AA] hover:bg-[#C8DDF0]"
                            : "border border-white/10 bg-white/[0.05] text-zinc-200 hover:bg-white/[0.1]"
                        }`}
                      >
                        Filtri sıfırla ({selectedMonth})
                      </button>
                    ) : (
                      <p className={`text-center text-[11px] ${lightMode ? "text-[#52677D]" : "text-zinc-500"}`}>
                        Süzgəcdən keçirmək üçün sol tərəfdəki aya klikləyin
                      </p>
                    )}
                  </div>
                </>
              ) : (
                <div className={`flex h-full items-center justify-center text-sm ${lightMode ? "text-[#52677D]" : "text-zinc-500"}`}>
                  Ay seçilməyib
                </div>
              )}
            </aside>
          </div>
        </section>
      );
    }

    // =========================================================================
    // MAIN APPLICATION — GREEN DECK SHELL (240px #000 Sidebar + #121212 Canvas + Persistent Bottom Bar)
    // =========================================================================
    function App() {
      const getAcademicYearForDate = (dateStr) => {
        if (!dateStr || dateStr.length < 7) return "2026-2027";
        const [y, m] = dateStr.split("-").map(Number);
        if (!y || !m) return "2026-2027";
        return m >= 9 ? `${y}-${y + 1}` : `${y - 1}-${y}`;
      };

      const isAdminRoute = window.location.pathname.toLowerCase().startsWith("/admin");
      const [user, setUser] = useState(null);
      const [lightMode, setLightMode] = useState(() => localStorage.getItem("babek_theme") === "light");
      const [userMenuOpen, setUserMenuOpen] = useState(false);
      const [mobileNavOpen, setMobileNavOpen] = useState(false);
      const [headerInfoModal, setHeaderInfoModal] = useState(null);
      const [yearMenuOpen, setYearMenuOpen] = useState(false);
      const [monthMenuOpen, setMonthMenuOpen] = useState(false);
      const [analysisTab, setAnalysisTab] = useState("teachers"); // teachers | subjects | grades
      const [monthlyMetric, setMonthlyMetric] = useState("count"); // count | avg
      const [hoveredMonthIdx, setHoveredMonthIdx] = useState(null);
      const [topicMenuOpen, setTopicMenuOpen] = useState(false);
      const [subjectMenuOpen, setSubjectMenuOpen] = useState(false);
      const [hourMenuOpen, setHourMenuOpen] = useState(false);
      const [gradeMenuOpen, setGradeMenuOpen] = useState(false);
      const [hoveredGradeNum, setHoveredGradeNum] = useState(null);
      const [selectedTeacher, setSelectedTeacher] = useState(null);
      const [sessionLoading, setSessionLoading] = useState(() => isSupabaseConfigured());
      const APP_VERSION = "2.7.0";
      const [installPrompt, setInstallPrompt] = useState(null);
      const [updateAvailable, setUpdateAvailable] = useState(false);
      const [updatingApp, setUpdatingApp] = useState(false);
      const [waitingSw, setWaitingSw] = useState(null);
      const [observations, setObservations] = useState([]);
      const [teachers, setTeachers] = useState([]);
      const [teachersModalOpen, setTeachersModalOpen] = useState(false);
      const [teacherPickerOpen, setTeacherPickerOpen] = useState(false);
      const [teacherModalSearch, setTeacherModalSearch] = useState("");
      const [newTeacherName, setNewTeacherName] = useState("");
      const [newTeacherSpec, setNewTeacherSpec] = useState("");
      const [importingTeachers, setImportingTeachers] = useState(false);
      const [tab, setTab] = useState("center"); // center | overview | new | list
      const [chartMode, setChartMode] = useState("criteria"); // criteria | trend
      const [selectedSchoolFilter, setSelectedSchoolFilter] = useState("all");
      const [adminSchoolModalOpen, setAdminSchoolModalOpen] = useState(false);
      const [adminSchoolSearch, setAdminSchoolSearch] = useState("");
      const [schoolTypeFilter, setSchoolTypeFilter] = useState("all");
      const [globalSearch, setGlobalSearch] = useState("");
      const [academicYearFilter, setAcademicYearFilter] = useState(() => getAcademicYearForDate(new Date().toISOString().slice(0, 10)));
      const [monthFilter, setMonthFilter] = useState(() => new Date().toISOString().slice(0, 7));
      const [viewingObs, setViewingObs] = useState(null);
      const [activeRemarkCritId, setActiveRemarkCritId] = useState(null);
      const [activeNoteCritId, setActiveNoteCritId] = useState(null);
      const [activeFinalPicker, setActiveFinalPicker] = useState(null);
      const [printObs, setPrintObs] = useState(null);
      const [toast, setToast] = useState("");

      // Form State
      const [editingId, setEditingId] = useState(null);
      const [teacherName, setTeacherName] = useState("");
      const [grade, setGrade] = useState("5A");
      const [subject, setSubject] = useState("Riyaziyyat");
      const [topic, setTopic] = useState("");
      const [lessonDate, setLessonDate] = useState(new Date().toISOString().slice(0, 10));
      const [lessonHour, setLessonHour] = useState("1-ci saat");
      const [rubricScores, setRubricScores] = useState(() => {
        const obj = {};
        ARTI_CRITERIA.forEach((c) => { obj[c.id] = { score: 0, note: "", summaryRemark: "", approved: false }; });
        return obj;
      });
      const [strengths, setStrengths] = useState("");
      const [improvements, setImprovements] = useState("");
      const [nextFocus, setNextFocus] = useState("");
      const [saving, setSaving] = useState(false);

      const showToast = (msg) => {
        setToast(msg);
        setTimeout(() => setToast(""), 3200);
      };

      const availableGrades = useMemo(() => getGradesForSchool(user?.school_id), [user]);

      useEffect(() => {
        document.documentElement.classList.toggle("theme-light", lightMode);
        localStorage.setItem("babek_theme", lightMode ? "light" : "dark");
      }, [lightMode]);

      const toggleTheme = () => setLightMode((prev) => !prev);

      useEffect(() => {
        let swReg = null;
        const checkLatestVersion = async () => {
          try {
            if (swReg) swReg.update().catch(() => {});
            const res = await fetch(`/version.json?t=${Date.now()}`, { cache: "no-store" });
            if (res.ok) {
              const info = await res.json();
              if (info?.version && info.version !== APP_VERSION) {
                setUpdateAvailable(true);
              }
            }
          } catch {}
        };

        if ("serviceWorker" in navigator) {
          navigator.serviceWorker.register(`/sw.js?v=${APP_VERSION}`).then((reg) => {
            swReg = reg;
            if (reg.waiting) {
              setWaitingSw(reg.waiting);
              setUpdateAvailable(true);
            }
            reg.addEventListener("updatefound", () => {
              const installing = reg.installing;
              if (!installing) return;
              installing.addEventListener("statechange", () => {
                if (installing.state === "installed" && navigator.serviceWorker.controller) {
                  setWaitingSw(installing);
                  setUpdateAvailable(true);
                }
              });
            });
          }).catch(() => {});
        }

        const onVisibility = () => {
          if (document.visibilityState === "visible") checkLatestVersion();
        };
        const interval = setInterval(checkLatestVersion, 180000);
        checkLatestVersion();

        const onBeforeInstall = (e) => {
          e.preventDefault();
          setInstallPrompt(e);
        };
        const onInstalled = () => setInstallPrompt(null);
        window.addEventListener("beforeinstallprompt", onBeforeInstall);
        window.addEventListener("appinstalled", onInstalled);
        document.addEventListener("visibilitychange", onVisibility);
        return () => {
          clearInterval(interval);
          window.removeEventListener("beforeinstallprompt", onBeforeInstall);
          window.removeEventListener("appinstalled", onInstalled);
          document.removeEventListener("visibilitychange", onVisibility);
        };
      }, []);

      const handleApplyUpdate = async () => {
        setUpdatingApp(true);
        try {
          if (waitingSw) {
            waitingSw.postMessage("SKIP_WAITING");
          }
          if ("caches" in window) {
            const keys = await caches.keys();
            await Promise.all(keys.map((k) => caches.delete(k)));
          }
          await fetch(`/manifest.json?v=${Date.now()}`, { cache: "no-store" }).catch(() => {});
        } catch {}
        window.location.reload();
      };

      const handleInstallApp = async () => {
        if (!installPrompt) return;
        installPrompt.prompt();
        const choice = await installPrompt.userChoice;
        if (choice?.outcome === "accepted") {
          setInstallPrompt(null);
          showToast("Tətbiq cihazınıza quraşdırıldı.");
        }
      };

      useEffect(() => {
        if (!isSupabaseConfigured()) return;
        let active = true;
        (async () => {
          try {
            const sb = getSupabaseClient();
            const { data: { session } } = await sb.auth.getSession();
            if (session?.user && active) {
              const { data: profile } = await sb
                .from("profiles")
                .select("*")
                .eq("id", session.user.id)
                .single();
              if (profile && active) {
                setUser({ ...profile, mode: "cloud" });
              }
            }
          } catch { }
          if (active) setSessionLoading(false);
        })();
        return () => { active = false; };
      }, []);

      const availableAcademicYears = useMemo(() => {
        const set = new Set();
        set.add(getAcademicYearForDate(new Date().toISOString().slice(0, 10)));
        observations.forEach((o) => {
          if (o.lesson_date && o.lesson_date.length >= 7) {
            set.add(getAcademicYearForDate(o.lesson_date));
          }
        });
        return Array.from(set).sort().reverse();
      }, [observations]);

      const availableMonths = useMemo(() => {
        const set = new Set();
        const todayYm = new Date().toISOString().slice(0, 7);
        if (academicYearFilter === "all" || getAcademicYearForDate(todayYm + "-01") === academicYearFilter) {
          set.add(todayYm);
        }
        observations.forEach((o) => {
          if (o.lesson_date && o.lesson_date.length >= 7) {
            if (academicYearFilter === "all" || getAcademicYearForDate(o.lesson_date) === academicYearFilter) {
              set.add(o.lesson_date.slice(0, 7));
            }
          }
        });
        return Array.from(set).sort().reverse();
      }, [observations, academicYearFilter]);

      const handleAcademicYearChange = (nextYear) => {
        setAcademicYearFilter(nextYear);
        setYearMenuOpen(false);
        setSelectedTeacher(null);
        if (nextYear !== "all" && monthFilter !== "all" && getAcademicYearForDate(monthFilter + "-01") !== nextYear) {
          setMonthFilter("all");
        }
      };

      const schoolTeachers = useMemo(() => {
        const set = new Set();
        observations.forEach((o) => {
          if (user?.role === "rts_mudir" || o.school_id === user?.school_id) {
            if (o.teacher_name) set.add(o.teacher_name);
          }
        });
        return Array.from(set).sort();
      }, [observations, user]);

      const previousTeacherObs = useMemo(() => {
        if (!teacherName.trim() || editingId) return null;
        const target = teacherName.trim().toLowerCase();
        const matches = observations
          .filter((o) => (user?.role === "rts_mudir" || o.school_id === user?.school_id) && o.teacher_name?.toLowerCase() === target)
          .sort((a, b) => (b.lesson_date || "").localeCompare(a.lesson_date || ""));
        return matches[0] || null;
      }, [teacherName, observations, user, editingId]);

      const handleDelete = async (obs) => {
        if (!window.confirm(`"${obs.teacher_name}" (${obs.lesson_date}) dərs dinləməsini silmək istədiyinizə əminsiniz?`)) return;
        try {
          if (user.mode === "cloud") {
            const sb = getSupabaseClient();
            const { error } = await sb.from("observations").delete().eq("id", obs.id);
            if (error) throw error;
            await loadObservations();
          } else {
            const updated = observations.filter((o) => o.id !== obs.id);
            setObservations(updated);
            localStorage.setItem("babek_arti_obs_v3", JSON.stringify(updated));
          }
          if (viewingObs?.id === obs.id) setViewingObs(null);
          showToast("Müşahidə silindi.");
        } catch (err) {
          showToast("Silmə xətası: " + err.message);
        }
      };

      useEffect(() => {
        if (!user) return;
        setTab(user.role === "rts_mudir" ? "center" : "overview");
        const grades = getGradesForSchool(user.school_id);
        if (!grades.includes(grade)) setGrade(grades[0] || "5A");
        loadObservations();
        loadTeachers();
      }, [user]);

      const loadTeachers = async () => {
        if (!user) return;
        if (user?.mode === "cloud") {
          const sb = getSupabaseClient();
          let query = sb.from("teachers").select("*").order("full_name", { ascending: true });
          if (user.role !== "rts_mudir") {
            query = query.eq("school_id", user.school_id);
          }
          const { data, error } = await query;
          if (!error && data) setTeachers(data);
        } else {
          try {
            const stored = localStorage.getItem("babek_arti_teachers_v1");
            const list = stored ? JSON.parse(stored) : [];
            setTeachers(user.role === "rts_mudir" ? list : list.filter((t) => t.school_id === user.school_id));
          } catch {
            setTeachers([]);
          }
        }
      };

      const mySchoolTeachers = useMemo(() => {
        if (!user) return [];
        if (user.role === "rts_mudir") return teachers;
        return teachers.filter((t) => t.school_id === user.school_id);
      }, [teachers, user]);

      const matchesSubjectSpecialty = (spec, subj) => {
        const s = (spec || "").trim().toLowerCase();
        const f = (subj || "").trim().toLowerCase();
        if (!s || !f) return false;
        const inner = (f.match(/\(([^)]+)\)/)?.[1] || f).trim();
        if (s.includes(inner) || inner.includes(s)) return true;
        const core = inner.replace(/\bdili\b/g, "").trim();
        if (core.length >= 4 && s.includes(core)) return true;
        if (inner === "riyaziyyat" && s.includes("riyaz")) return true;
        if (f.includes("gçqh") && (s.includes("gçqh") || s.includes("gcqh") || s.includes("hərbi") || s.includes("herbi") || s.includes("çağırış") || s.includes("cagiris"))) return true;
        return false;
      };

      const pickerTeachers = useMemo(() => {
        const list = [...mySchoolTeachers];
        const existingLower = new Set(list.map((t) => (t.full_name || "").trim().toLowerCase()));
        schoolTeachers.forEach((name) => {
          const key = (name || "").trim().toLowerCase();
          if (key && !existingLower.has(key)) {
            list.push({ id: "hist-" + key, full_name: name, specialty: "", school_id: user?.school_id });
          }
        });
        const q = teacherName.trim().toLowerCase();
        const filtered = q
          ? list.filter((t) =>
            (t.full_name || "").toLowerCase().includes(q) ||
            (t.specialty || "").toLowerCase().includes(q)
          )
          : list;
        return filtered.sort((a, b) => {
          const aMatch = matchesSubjectSpecialty(a.specialty, subject) ? 1 : 0;
          const bMatch = matchesSubjectSpecialty(b.specialty, subject) ? 1 : 0;
          if (aMatch !== bMatch) return bMatch - aMatch;
          return (a.full_name || "").localeCompare(b.full_name || "", "az");
        });
      }, [mySchoolTeachers, schoolTeachers, teacherName, subject, user]);

      const downloadTeacherTemplate = () => {
        const sample = [
          { "Soyad": "Məmmədov", "Ad": "Elvin", "Ata adı": "Rəşid oğlu", "İxtisas": "Riyaziyyat" },
          { "Soyad": "Əliyeva", "Ad": "Aynur", "Ata adı": "Kamal qızı", "İxtisas": "Azərbaycan dili və ədəbiyyat" },
          { "Soyad": "Həsənov", "Ad": "Tural", "Ata adı": "Vaqif oğlu", "İxtisas": "Fizika" }
        ];
        exportToExcel(sample, "Muellimler", "Muellim_Siyahisi_Sablon");
        showToast("Nümunə Excel faylı yükləndi.");
      };

      const handleImportTeachersExcel = async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        e.target.value = "";
        if (!window.XLSX) {
          showToast("Excel oxuyucu yüklənməyib. Səhifəni yeniləyin.");
          return;
        }
        setImportingTeachers(true);
        try {
          const buf = await file.arrayBuffer();
          const wb = window.XLSX.read(buf, { type: "array" });
          const ws = wb.Sheets[wb.SheetNames[0]];
          const rawRows = window.XLSX.utils.sheet_to_json(ws, { defval: "" });
          if (!rawRows.length) {
            showToast("Excel faylında məlumat tapılmadı.");
            return;
          }

          const normKey = (k) => String(k || "").toLowerCase().replace(/[\s._-]+/g, "");
          const pickVal = (row, patterns) => {
            for (const key of Object.keys(row)) {
              const nk = normKey(key);
              if (patterns.some((p) => nk.includes(p))) {
                const v = String(row[key] ?? "").trim();
                if (v) return v;
              }
            }
            return "";
          };

          const existingNames = new Set(
            mySchoolTeachers.map((t) => (t.full_name || "").trim().toLowerCase())
          );
          const toInsert = [];

          rawRows.forEach((row) => {
            const fullCombined = pickVal(row, ["adsoyadata", "soyadadata", "saa", "muellim", "müəllim", "fullname", "tamad", "adsoyad"]);
            const soyad = pickVal(row, ["soyad", "surname", "lastname", "familiya"]);
            const ata = pickVal(row, ["ata", "father", "patronymic"]);
            let ad = "";
            for (const key of Object.keys(row)) {
              const nk = normKey(key);
              if (nk === "ad" || nk === "adı" || nk === "adi" || nk === "name" || nk === "firstname") {
                ad = String(row[key] ?? "").trim();
                break;
              }
            }
            let fullName = [soyad, ad, ata].filter(Boolean).join(" ").trim();
            if (!fullName) fullName = fullCombined;
            if (!fullName) {
              const vals = Object.values(row).map((v) => String(v ?? "").trim()).filter(Boolean);
              if (vals.length) fullName = vals[0];
            }
            let specialty = pickVal(row, ["ixtisas", "fenn", "fənn", "subject", "specialty", "tedris", "tədris"]);
            if (!specialty && !soyad && !fullCombined) {
              const vals = Object.values(row).map((v) => String(v ?? "").trim()).filter(Boolean);
              if (vals.length >= 2) specialty = vals[1];
            }
            fullName = fullName.replace(/\s+/g, " ").trim();
            specialty = specialty.replace(/\s+/g, " ").trim();
            if (!fullName) return;
            const key = fullName.toLowerCase();
            if (existingNames.has(key)) return;
            existingNames.add(key);
            toInsert.push({
              school_id: user.school_id || "babek_seher_1",
              full_name: fullName,
              specialty,
              uploaded_by: user.id
            });
          });

          if (!toInsert.length) {
            showToast("Yeni əlavə ediləcək müəllim tapılmadı (siyahı artıq mövcuddur).");
            return;
          }

          if (user.mode === "cloud") {
            const sb = getSupabaseClient();
            const { error } = await sb.from("teachers").insert(toInsert);
            if (error) throw error;
            await loadTeachers();
          } else {
            const stored = JSON.parse(localStorage.getItem("babek_arti_teachers_v1") || "[]");
            const added = toInsert.map((r, i) => ({ id: "loc-t-" + Date.now() + "-" + i, ...r }));
            const next = [...added, ...stored];
            localStorage.setItem("babek_arti_teachers_v1", JSON.stringify(next));
            setTeachers(user.role === "rts_mudir" ? next : next.filter((t) => t.school_id === user.school_id));
          }
          showToast(`${toInsert.length} müəllim uğurla əlavə edildi!`);
        } catch (err) {
          showToast("Excel yükləmə xətası: " + err.message);
        } finally {
          setImportingTeachers(false);
        }
      };

      const handleAddManualTeacher = async (e) => {
        if (e && e.preventDefault) e.preventDefault();
        const name = newTeacherName.trim();
        const spec = newTeacherSpec.trim();
        if (!name) {
          showToast("Zəhmət olmasa müəllimin adını daxil edin.");
          return;
        }
        try {
          const row = {
            school_id: user.school_id || "babek_seher_1",
            full_name: name,
            specialty: spec,
            uploaded_by: user.id
          };
          if (user.mode === "cloud") {
            const sb = getSupabaseClient();
            const { error } = await sb.from("teachers").insert([row]);
            if (error) throw error;
            await loadTeachers();
          } else {
            const stored = JSON.parse(localStorage.getItem("babek_arti_teachers_v1") || "[]");
            const next = [{ id: "loc-t-" + Date.now(), ...row }, ...stored];
            localStorage.setItem("babek_arti_teachers_v1", JSON.stringify(next));
            setTeachers(user.role === "rts_mudir" ? next : next.filter((t) => t.school_id === user.school_id));
          }
          setNewTeacherName("");
          setNewTeacherSpec("");
          showToast("Müəllim əlavə edildi.");
        } catch (err) {
          showToast("Xəta: " + err.message);
        }
      };

      const handleDeleteTeacher = async (t) => {
        if (!window.confirm(`"${t.full_name}" müəllimini siyahıdan silmək istəyirsiniz?`)) return;
        try {
          if (user.mode === "cloud") {
            const sb = getSupabaseClient();
            const { error } = await sb.from("teachers").delete().eq("id", t.id);
            if (error) throw error;
            await loadTeachers();
          } else {
            const stored = JSON.parse(localStorage.getItem("babek_arti_teachers_v1") || "[]");
            const next = stored.filter((x) => x.id !== t.id);
            localStorage.setItem("babek_arti_teachers_v1", JSON.stringify(next));
            setTeachers(user.role === "rts_mudir" ? next : next.filter((x) => x.school_id === user.school_id));
          }
          showToast("Müəllim silindi.");
        } catch (err) {
          showToast("Silmə xətası: " + err.message);
        }
      };

      const loadObservations = async () => {
        if (user?.mode === "cloud") {
          const sb = getSupabaseClient();
          const { data, error } = await sb
            .from("observations")
            .select("*")
            .order("lesson_date", { ascending: false });
          if (!error && data) setObservations(data);
        } else {
          const stored = localStorage.getItem("babek_arti_obs_v3");
          if (stored) {
            setObservations(JSON.parse(stored));
          } else {
            localStorage.setItem("babek_arti_obs_v3", JSON.stringify(DEMO_OBSERVATIONS));
            setObservations(DEMO_OBSERVATIONS);
          }
        }
      };

      const gradeLevel = parseInt(grade, 10) || 5;
      const gradeSubjects = window.ALL_SUBJECTS || SUBJECTS;
      const allTopicsDb = window.CURRICULUM_TOPICS_DB || TOPICS_DB;
      const resolvedTopicGrade = useMemo(() => {
        if (allTopicsDb[`${gradeLevel}_${subject}`]?.length) return gradeLevel;
        for (let d = 1; d <= 10; d++) {
          if (gradeLevel + d <= 11 && allTopicsDb[`${gradeLevel + d}_${subject}`]?.length) return gradeLevel + d;
          if (gradeLevel - d >= 1 && allTopicsDb[`${gradeLevel - d}_${subject}`]?.length) return gradeLevel - d;
        }
        return gradeLevel;
      }, [allTopicsDb, gradeLevel, subject]);
      const suggestedTopics = allTopicsDb[`${resolvedTopicGrade}_${subject}`] || [];
      const subjectHours = (window.SUBJECT_HOURS && window.SUBJECT_HOURS[`${resolvedTopicGrade}_${subject}`]) || null;
      const filteredTopics = useMemo(() => {
        const q = topic.trim().toLowerCase();
        if (!q) return suggestedTopics;
        const matched = suggestedTopics.filter((t) => t.toLowerCase().includes(q));
        return matched.length ? matched : suggestedTopics;
      }, [suggestedTopics, topic]);

      const totalScore = useMemo(() => {
        const raw = Object.values(rubricScores).reduce((sum, item) => sum + (item.score || 0), 0);
        return Math.round((raw / 44) * 100);
      }, [rubricScores]);

      const completedCriteriaCount = useMemo(() => {
        return ARTI_CRITERIA.filter((c) => (rubricScores[c.id]?.score || 0) > 0).length;
      }, [rubricScores]);

      const resetForm = () => {
        setEditingId(null);
        setTeacherName("");
        setGrade(availableGrades[0] || "5A");
        setSubject("Riyaziyyat");
        setTopic("");
        setLessonDate(new Date().toISOString().slice(0, 10));
        setLessonHour("1-ci saat");
        const obj = {};
        ARTI_CRITERIA.forEach((c) => { obj[c.id] = { score: 0, note: "", summaryRemark: "", approved: false }; });
        setRubricScores(obj);
        setStrengths("");
        setImprovements("");
        setNextFocus("");
      };

      const handleSave = async (e) => {
        if (e && e.preventDefault) e.preventDefault();
        if (!teacherName.trim() || !topic.trim()) {
          showToast("Zəhmət olmasa müəllimin adını və mövzunu daxil edin.");
          return;
        }
        setSaving(true);
        const payload = {
          school_id: user.school_id || "babek_seher_1",
          observer_name: user.full_name,
          observer_role: user.role,
          teacher_name: teacherName.trim(),
          grade,
          subject,
          topic: topic.trim(),
          lesson_date: lessonDate,
          lesson_hour: lessonHour,
          rubric_scores: rubricScores,
          total_score: totalScore,
          strengths,
          improvements,
          next_focus: nextFocus
        };

        try {
          if (user.mode === "cloud") {
            const sb = getSupabaseClient();
            if (editingId) {
              const { error } = await sb.from("observations").update(payload).eq("id", editingId);
              if (error) throw error;
            } else {
              const { error } = await sb.from("observations").insert([{ ...payload, observer_id: user.id }]);
              if (error) throw error;
            }
            await loadObservations();
          } else {
            let updated;
            if (editingId) {
              updated = observations.map((o) => (o.id === editingId ? { ...o, ...payload } : o));
            } else {
              updated = [{ id: "local-" + Date.now(), ...payload }, ...observations];
            }
            setObservations(updated);
            localStorage.setItem("babek_arti_obs_v3", JSON.stringify(updated));
          }
          showToast(editingId ? "Müşahidə yeniləndi!" : "Dərs müşahidəsi yadda saxlanıldı!");
          resetForm();
          setTab("list");
        } catch (err) {
          showToast("Xəta: " + err.message);
        } finally {
          setSaving(false);
        }
      };

      const startEdit = (obs) => {
        setEditingId(obs.id);
        setTeacherName(obs.teacher_name);
        setGrade(obs.grade);
        setSubject(obs.subject);
        setTopic(obs.topic);
        setLessonDate(obs.lesson_date);
        setLessonHour(obs.lesson_hour);
        setRubricScores(obs.rubric_scores || {});
        setStrengths(obs.strengths || "");
        setImprovements(obs.improvements || "");
        setNextFocus(obs.next_focus || "");
        setViewingObs(null);
        setTab("new");
      };

      const triggerPrint = (obs) => {
        setPrintObs(obs);
        setTimeout(() => window.print(), 200);
      };

      const visibleObservations = useMemo(() => {
        const q = globalSearch.trim().toLowerCase();
        return observations.filter((o) => {
          if (user?.role !== "rts_mudir" && o.school_id !== user?.school_id) return false;
          if (user?.role === "rts_mudir" && selectedSchoolFilter !== "all" && o.school_id !== selectedSchoolFilter) return false;
          if (academicYearFilter !== "all" && getAcademicYearForDate(o.lesson_date) !== academicYearFilter) return false;
          if (monthFilter !== "all" && !o.lesson_date?.startsWith(monthFilter)) return false;
          if (q) {
            const hay = `${o.teacher_name} ${o.subject} ${o.grade} ${o.topic} ${getSchoolName(o.school_id)}`.toLowerCase();
            if (!hay.includes(q)) return false;
          }
          return true;
        });
      }, [observations, user, selectedSchoolFilter, academicYearFilter, monthFilter, globalSearch]);

      const dashboardData = useMemo(() => {
        const yearScopedObs = observations.filter((o) => {
          if (user?.role !== "rts_mudir" && o.school_id !== user?.school_id) return false;
          if (user?.role === "rts_mudir" && selectedSchoolFilter !== "all" && o.school_id !== selectedSchoolFilter) return false;
          if (academicYearFilter !== "all" && getAcademicYearForDate(o.lesson_date) !== academicYearFilter) return false;
          return true;
        });

        const scopedObs = yearScopedObs.filter((o) => {
          if (monthFilter !== "all" && !o.lesson_date?.startsWith(monthFilter)) return false;
          return true;
        });

        const bySchool = SCHOOLS.map((s) => {
          const list = scopedObs.filter((o) => o.school_id === s.id);
          const dirCount = list.filter((o) => o.observer_role === "direktor").length;
          const depCount = list.filter((o) => o.observer_role === "ders_mudiri").length;
          const avg = list.length ? Math.round(list.reduce((a, b) => a + b.total_score, 0) / list.length) : 0;
          return { ...s, total: list.length, dirCount, depCount, avg };
        });

        const filteredSchools = bySchool.filter((s) => {
          if (user?.role === "rts_mudir" && selectedSchoolFilter !== "all" && s.id !== selectedSchoolFilter) return false;
          if (schoolTypeFilter !== "all" && s.type !== schoolTypeFilter) return false;
          if (globalSearch.trim() && !s.name.toLowerCase().includes(globalSearch.toLowerCase())) return false;
          return true;
        });

        const totalLessons = scopedObs.length;
        const uniqueTeachersCount = new Set(
          scopedObs.map((o) => (o.teacher_name || "").trim()).filter(Boolean)
        ).size;
        const avgAll = totalLessons ? Math.round(scopedObs.reduce((a, b) => a + b.total_score, 0) / totalLessons) : 0;
        const activeSchools = bySchool.filter((s) => s.total > 0).length;
        const inactiveSchools = SCHOOLS.length - activeSchools;
        const lowScoreObs = scopedObs.filter((o) => o.total_score < 65);

        const criteriaStats = ARTI_CRITERIA.map((c) => {
          const vals = scopedObs.map((o) => o.rubric_scores?.[c.id]?.score || 0).filter((v) => v > 0);
          const avg = vals.length ? +(vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(2) : 0;
          return {
            id: c.id,
            label: `M${c.id}`,
            fullLabel: c.title,
            value: avg,
            count: vals.length
          };
        });

        const weakCriteria = criteriaStats.filter((c) => c.count > 0 && c.value < 2.8).sort((a, b) => a.value - b.value);

        const trendPoints = [...scopedObs]
          .sort((a, b) => (a.lesson_date || "").localeCompare(b.lesson_date || ""))
          .slice(-12)
          .map((o) => ({
            label: (o.lesson_date || "").slice(5),
            fullLabel: `${o.teacher_name} • ${o.subject} (${o.grade}) — ${o.lesson_date}`,
            value: o.total_score || 0
          }));

        // Monthly dynamics across the selected academic year (real database aggregation)
        let monthKeys = [];
        if (academicYearFilter !== "all" && academicYearFilter.includes("-")) {
          const [sy, ey] = academicYearFilter.split("-").map(Number);
          monthKeys = [
            `${sy}-09`, `${sy}-10`, `${sy}-11`, `${sy}-12`,
            `${ey}-01`, `${ey}-02`, `${ey}-03`, `${ey}-04`, `${ey}-05`, `${ey}-06`
          ];
          yearScopedObs.forEach((o) => {
            const ym = o.lesson_date?.slice(0, 7);
            if (ym && !monthKeys.includes(ym)) monthKeys.push(ym);
          });
          monthKeys.sort();
        } else {
          const mSet = new Set(yearScopedObs.map((o) => o.lesson_date?.slice(0, 7)).filter(Boolean));
          monthKeys = Array.from(mSet).sort().slice(-12);
        }

        const monthlyDynamics = monthKeys.map((ym) => {
          const list = yearScopedObs.filter((o) => o.lesson_date?.startsWith(ym));
          const count = list.length;
          const avg = count ? Math.round(list.reduce((a, b) => a + (b.total_score || 0), 0) / count) : 0;
          const teachersCount = new Set(list.map((o) => (o.teacher_name || "").trim()).filter(Boolean)).size;
          const mNum = ym.split("-")[1];
          const shortLabel = (AZ_MONTHS[mNum] || mNum).slice(0, 3);
          return {
            ym,
            shortLabel,
            fullLabel: formatMonthLabel(ym),
            count,
            avg,
            teachersCount
          };
        });

        // Statistical breakdown: Teachers, Subjects, Grades (100% real data)
        const teacherMap = new Map();
        const subjectMap = new Map();
        const gradeMap = new Map();

        scopedObs.forEach((o) => {
          const tName = (o.teacher_name || "").trim() || "Adsız müəllim";
          if (!teacherMap.has(tName)) teacherMap.set(tName, { name: tName, scores: [], subjects: new Set(), lowCount: 0 });
          const tRec = teacherMap.get(tName);
          tRec.scores.push(o.total_score || 0);
          if (o.subject) tRec.subjects.add(o.subject);
          if ((o.total_score || 0) < 65) tRec.lowCount += 1;

          const sName = (o.subject || "").trim() || "Digər";
          if (!subjectMap.has(sName)) subjectMap.set(sName, { name: sName, scores: [], teachers: new Set(), lowCount: 0 });
          const sRec = subjectMap.get(sName);
          sRec.scores.push(o.total_score || 0);
          if (o.teacher_name) sRec.teachers.add(o.teacher_name);
          if ((o.total_score || 0) < 65) sRec.lowCount += 1;

          const gName = (o.grade || "").trim() || "—";
          if (!gradeMap.has(gName)) gradeMap.set(gName, { name: gName, scores: [], subjects: new Set(), lowCount: 0 });
          const gRec = gradeMap.get(gName);
          gRec.scores.push(o.total_score || 0);
          if (o.subject) gRec.subjects.add(o.subject);
          if ((o.total_score || 0) < 65) gRec.lowCount += 1;
        });

        const byTeacher = Array.from(teacherMap.values())
          .map((r) => ({
            name: r.name,
            count: r.scores.length,
            avg: Math.round(r.scores.reduce((a, b) => a + b, 0) / r.scores.length),
            min: Math.min(...r.scores),
            max: Math.max(...r.scores),
            lowCount: r.lowCount,
            meta: Array.from(r.subjects).slice(0, 2).join(", ")
          }))
          .sort((a, b) => b.avg - a.avg || b.count - a.count);

        const bySubject = Array.from(subjectMap.values())
          .map((r) => ({
            name: r.name,
            count: r.scores.length,
            avg: Math.round(r.scores.reduce((a, b) => a + b, 0) / r.scores.length),
            min: Math.min(...r.scores),
            max: Math.max(...r.scores),
            lowCount: r.lowCount,
            meta: `${r.teachers.size} müəllim`
          }))
          .sort((a, b) => b.count - a.count || b.avg - a.avg);

        const byGrade = Array.from(gradeMap.values())
          .map((r) => ({
            name: r.name,
            count: r.scores.length,
            avg: Math.round(r.scores.reduce((a, b) => a + b, 0) / r.scores.length),
            min: Math.min(...r.scores),
            max: Math.max(...r.scores),
            lowCount: r.lowCount,
            meta: `${r.subjects.size} fənn`
          }))
          .sort((a, b) => {
            const na = parseInt(a.name, 10) || 99;
            const nb = parseInt(b.name, 10) || 99;
            return na - nb || a.name.localeCompare(b.name, "az");
          });

        return {
          yearScopedObs,
          scopedObs,
          bySchool: filteredSchools,
          allSchoolsStats: bySchool,
          totalLessons,
          uniqueTeachersCount,
          avgAll,
          activeSchools,
          inactiveSchools,
          lowScoreObs,
          criteriaStats,
          weakCriteria,
          trendPoints,
          monthlyDynamics,
          byTeacher,
          bySubject,
          byGrade
        };
      }, [observations, user, selectedSchoolFilter, academicYearFilter, monthFilter, schoolTypeFilter, globalSearch]);

      const exportArchiveExcel = () => {
        if (!visibleObservations.length) { showToast("İxrac ediləcək qeyd yoxdur."); return; }
        const rows = visibleObservations.map((o, idx) => {
          const base = {
            "№": idx + 1,
            "Tarix": o.lesson_date,
            "Məktəb": getSchoolName(o.school_id),
            "Müəllim": o.teacher_name,
            "Sinif": o.grade,
            "Fənn": o.subject,
            "Mövzu": o.topic,
            "Saat": o.lesson_hour,
            "Dinləyici": `${o.observer_name} (${getRoleLabel(o.observer_role)})`,
            "Ümumi Bal (100)": o.total_score
          };
          ARTI_CRITERIA.forEach((c) => {
            base[`Meyar ${c.id}`] = o.rubric_scores?.[c.id]?.score || 0;
          });
          base["Güclü tərəflər"] = o.strengths || "";
          base["Tövsiyələr"] = o.improvements || "";
          base["Növbəti diqqət"] = o.next_focus || "";
          return base;
        });
        exportToExcel(rows, "Ders_Dinlemeleri", `ARTI_Ders_Dinlemeleri_${monthFilter}`);
        showToast("Excel hesabatı yükləndi.");
      };

      const exportRtsSummaryExcel = () => {
        const rows = dashboardData.bySchool.map((s, idx) => ({
          "№": idx + 1,
          "Məktəb": s.name,
          "Növ": s.type === "umumi_orta" ? "Ümumi orta (1-9)" : "Tam orta (1-11)",
          "Direktor (dərs sayı)": s.dirCount,
          "Dərs Müdiri (dərs sayı)": s.depCount,
          "Cəmi Dinləmə": s.total,
          "Orta ARTİ Balı (100-dən)": s.avg || 0
        }));
        exportToExcel(rows, "Babek_RTS_Icmal", `Babek_RTS_Icmal_${monthFilter}`);
        showToast("Rayon icmalı Excel-ə çıxarıldı.");
      };

      if (sessionLoading) {
        return (
          <div className="min-h-screen bg-[#121212] text-white flex items-center justify-center">
            <div className="flex flex-col items-center gap-3">
              <img src="/logo.png" alt="Babək RTŞ" className="h-14 w-auto object-contain" />
              <div className="text-xs text-[#A7A7A7] font-bold uppercase tracking-widest">Yüklənir...</div>
            </div>
          </div>
        );
      }

      const updateBannerEl = updateAvailable ? (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[100] w-[calc(100%-24px)] max-w-lg gd-card px-4 py-3 flex items-center justify-between gap-3 shadow-2xl border-[#1769AA]/40">
          <div className="flex items-center gap-2.5 min-w-0">
            <img src="/favicon.png?v=4" alt="Dərs Dinləmə" className="w-8 h-8 rounded-lg shrink-0" />
            <div className="min-w-0">
              <div className="text-xs sm:text-sm font-bold text-white leading-tight">Yeni versiya mövcuddur!</div>
              <div className="text-[11px] text-[#A7A7A7] truncate">
                Proqramı və qısayol ikonunu yeniləmək üçün klikləyin.
              </div>
            </div>
          </div>
          <button
            type="button"
            disabled={updatingApp}
            onClick={handleApplyUpdate}
            className="gd-btn-primary !h-8 !px-4 !text-xs shrink-0"
          >
            {updatingApp ? "YENİLƏNİR..." : "YENİLƏ"}
          </button>
        </div>
      ) : null;

      if (!user) {
        return (
          <>
            <LoginScreen onLogin={setUser} isAdminRoute={isAdminRoute} canInstall={!!installPrompt} onInstall={handleInstallApp} lightMode={lightMode} onToggleTheme={toggleTheme} />
            {updateBannerEl}
          </>
        );
      }

      const currentSchoolObj = getSchoolObj(user.school_id);
      const isRts = user.role === "rts_mudir";
      const scoreTextColor = (s) =>
        s >= 80 ? "text-[#1DB954]" : s >= 65 ? "text-[#F59B23]" : s > 0 ? "text-[#E22134]" : "text-[#A7A7A7]";

      const renderDashboard = () => {
        const chartObs = selectedTeacher
          ? dashboardData.scopedObs.filter((o) => o.teacher_name === selectedTeacher)
          : dashboardData.scopedObs;

        const activeCriteriaStats = selectedTeacher
          ? ARTI_CRITERIA.map((c) => {
            const vals = chartObs.map((o) => o.rubric_scores?.[c.id]?.score || 0).filter((v) => v > 0);
            const avg = vals.length ? +(vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(2) : 0;
            return { id: c.id, label: `M${c.id}`, fullLabel: c.title, value: avg, count: vals.length };
          })
          : dashboardData.criteriaStats;

        const activeWeakCriteria = activeCriteriaStats
          .filter((c) => c.count > 0 && c.value < 2.8)
          .sort((a, b) => a.value - b.value);

        const activeLowScoreObs = chartObs.filter((o) => o.total_score < 65);

        const alertCount =
          activeWeakCriteria.length +
          activeLowScoreObs.length +
          (!selectedTeacher && isRts && dashboardData.inactiveSchools > 0 ? 1 : 0);

        const activeTrendPoints = selectedTeacher
          ? [...chartObs]
            .sort((a, b) => (a.lesson_date || "").localeCompare(b.lesson_date || ""))
            .slice(-12)
            .map((o) => ({
              label: (o.lesson_date || "").slice(5),
              fullLabel: `${o.teacher_name} • ${o.subject} (${o.grade}) — ${o.lesson_date}`,
              value: o.total_score || 0
            }))
          : dashboardData.trendPoints;

        const maxMonthlyVal = Math.max(
          1,
          ...dashboardData.monthlyDynamics.map((m) => (monthlyMetric === "count" ? m.count : m.avg))
        );
        const analysisRows =
          analysisTab === "teachers"
            ? dashboardData.byTeacher
            : analysisTab === "subjects"
              ? dashboardData.bySubject
              : dashboardData.byGrade;

        return (
          <div className="space-y-4">
            {/* ROW 1: COMPACT DASHBOARD HEADER (Məktəb adı + Tədris ili + Ay seçimi + Əsas düymə) */}
            <div className={`gd-card p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 relative ${(yearMenuOpen || monthMenuOpen) ? "z-40" : "z-20"}`}>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="gd-overline text-[#4ADE80]">
                    {isRts ? "Babək RTŞ" : getRoleLabel(user.role)}
                  </span>
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#282828] text-[#B3B3B3] gd-mono font-semibold">
                    {academicYearFilter === "all" ? "Bütün tədris illəri" : `${academicYearFilter} tədris ili`} • {formatMonthLabel(monthFilter)}
                  </span>
                </div>
                <h1 className="text-xl sm:text-2xl font-bold tracking-[-0.02em] text-white mt-1 leading-snug truncate">
                  {isRts
                    ? selectedSchoolFilter !== "all"
                      ? getSchoolName(selectedSchoolFilter)
                      : `Rayon İcmalı (${SCHOOLS.length} Məktəb)`
                    : getSchoolName(user.school_id)}
                </h1>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {isRts && (
                  <button
                    type="button"
                    onClick={() => { setAdminSchoolSearch(""); setAdminSchoolModalOpen(true); }}
                    className={`gd-btn-secondary !h-9 !px-3.5 text-xs font-bold max-w-[240px] ${
                      selectedSchoolFilter !== "all" ? "!border-[#1769AA] !text-[#1769AA]" : ""
                    }`}
                    title="Bütün məktəblər siyahısından seç"
                  >
                    <Icon name="building" size={14} />
                    <span className="truncate">
                      {selectedSchoolFilter === "all"
                        ? `Bütün məktəblər (${SCHOOLS.length})`
                        : getSchoolName(selectedSchoolFilter)}
                    </span>
                    <Icon name="chevronDown" size={13} />
                  </button>
                )}
                {/* Academic Year Dropdown */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => { setYearMenuOpen((v) => !v); setMonthMenuOpen(false); }}
                    className="gd-btn-secondary !h-9 !px-3.5 text-xs font-bold"
                    title="Tədris ili seçimi"
                  >
                    <span className="gd-mono">
                      {academicYearFilter === "all" ? "Bütün illər" : academicYearFilter}
                    </span>
                    <Icon name="chevronDown" size={14} className={yearMenuOpen ? "rotate-180 transition" : "transition"} />
                  </button>
                  {yearMenuOpen && (
                    <>
                      <div className="fixed inset-0 z-30" onMouseDown={() => setYearMenuOpen(false)} />
                      <div className="m3-menu absolute right-0 sm:left-0 sm:right-auto mt-2 w-48 z-50 max-h-64 overflow-y-auto">
                        <button
                          type="button"
                          onClick={() => handleAcademicYearChange("all")}
                          className={`m3-menu-item ${academicYearFilter === "all" ? "m3-menu-item-active" : ""}`}
                        >
                          <span>Bütün tədris illəri</span>
                          {academicYearFilter === "all" && <Icon name="check" size={14} />}
                        </button>
                        {availableAcademicYears.map((yr) => (
                          <button
                            key={yr}
                            type="button"
                            onClick={() => handleAcademicYearChange(yr)}
                            className={`m3-menu-item ${academicYearFilter === yr ? "m3-menu-item-active" : ""}`}
                          >
                            <span className="gd-mono">{yr} tədris ili</span>
                            {academicYearFilter === yr && <Icon name="check" size={14} />}
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>

                {/* Month Dropdown */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => { setMonthMenuOpen((v) => !v); setYearMenuOpen(false); }}
                    className="gd-btn-secondary !h-9 !px-3.5 text-xs font-bold"
                    title="Ay seçimi"
                  >
                    <span>{formatMonthLabel(monthFilter)}</span>
                    <Icon name="chevronDown" size={14} className={monthMenuOpen ? "rotate-180 transition" : "transition"} />
                  </button>
                  {monthMenuOpen && (
                    <>
                      <div className="fixed inset-0 z-30" onMouseDown={() => setMonthMenuOpen(false)} />
                      <div className="m3-menu absolute right-0 sm:left-0 sm:right-auto mt-2 w-48 z-50 max-h-64 overflow-y-auto">
                        <button
                          type="button"
                          onClick={() => { setMonthFilter("all"); setSelectedTeacher(null); setMonthMenuOpen(false); }}
                          className={`m3-menu-item ${monthFilter === "all" ? "m3-menu-item-active" : ""}`}
                        >
                          <span>Bütün aylar</span>
                          {monthFilter === "all" && <Icon name="check" size={14} />}
                        </button>
                        {availableMonths.map((m) => (
                          <button
                            key={m}
                            type="button"
                            onClick={() => { setMonthFilter(m); setSelectedTeacher(null); setMonthMenuOpen(false); }}
                            className={`m3-menu-item ${monthFilter === m ? "m3-menu-item-active" : ""}`}
                          >
                            <span>{formatMonthLabel(m)}</span>
                            {monthFilter === m && <Icon name="check" size={14} />}
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>

                {isRts ? (
                  <button
                    type="button"
                    onClick={exportRtsSummaryExcel}
                    className="gd-btn-primary !h-9"
                  >
                    <Icon name="download" size={14} />
                    <span>EXCEL HESABAT</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setTeachersModalOpen(true)}
                    className="gd-btn-secondary !h-9 !px-3.5 !text-xs font-bold"
                    title="Excel faylından müəllim siyahısı əlavə et"
                  >
                    <Icon name="upload" size={14} className="text-[#1DB954]" />
                    <span>Excel-dən yüklə ({mySchoolTeachers.length})</span>
                  </button>
                )}
              </div>
            </div>

            {/* ROW 2: 4 REAL KPI STAT CARDS */}
            <div className="grid grid-cols-12 gap-4">
              {/* KPI 1: Ümumi dərs dinləmələrinin sayı */}
              <div className="col-span-6 lg:col-span-3 gd-card gd-card-hover p-4 flex flex-col justify-between">
                <div className="flex items-center justify-between gap-2">
                  <span className="gd-overline text-[#A7A7A7]">Ümumi dərs dinləmələri</span>
                  <span className="w-8 h-8 rounded-full bg-[#1DB954]/15 text-[#1DB954] flex items-center justify-center shrink-0">
                    <Icon name="activity" size={15} />
                  </span>
                </div>
                <div className="mt-3">
                  <div className="gd-mono text-3xl font-bold text-white leading-none">{dashboardData.totalLessons}</div>
                  <div className="text-[11px] text-[#A7A7A7] mt-1.5 truncate">
                    {isRts
                      ? `${dashboardData.activeSchools} / ${SCHOOLS.length} aktiv məktəb`
                      : dashboardData.totalLessons > 0
                        ? `${formatMonthLabel(monthFilter)} üzrə cəmi`
                        : "Seçilmiş dövrdə qeyd yoxdur"}
                  </div>
                </div>
              </div>

              {/* KPI 2: Dinlənilən müəllimlərin sayı */}
              <div className="col-span-6 lg:col-span-3 gd-card gd-card-hover p-4 flex flex-col justify-between">
                <div className="flex items-center justify-between gap-2">
                  <span className="gd-overline text-[#A7A7A7]">Dinlənilən müəllimlər</span>
                  <span className="w-8 h-8 rounded-full bg-[#38BDF8]/15 text-[#38BDF8] flex items-center justify-center shrink-0">
                    <Icon name="users" size={15} />
                  </span>
                </div>
                <div className="mt-3">
                  <div className="gd-mono text-3xl font-bold text-white leading-none">{dashboardData.uniqueTeachersCount}</div>
                  <div className="text-[11px] text-[#A7A7A7] mt-1.5 truncate">
                    {mySchoolTeachers.length > 0
                      ? `Ümumi bazada ${mySchoolTeachers.length} müəllim`
                      : dashboardData.uniqueTeachersCount > 0
                        ? "Unikal dinlənilən müəllim"
                        : "Məlumat yoxdur"}
                  </div>
                </div>
              </div>

              {/* KPI 3: Orta ARTİ qiymətləndirmə balı */}
              <div className="col-span-6 lg:col-span-3 gd-card gd-card-hover p-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="gd-overline text-[#A7A7A7]">Orta ARTİ balı</div>
                  <div className={`gd-mono text-3xl font-bold leading-none mt-2 ${scoreTextColor(dashboardData.avgAll)}`}>
                    {dashboardData.avgAll}<span className="text-xs text-[#A7A7A7] font-normal">/100</span>
                  </div>
                  <div className="text-[11px] text-[#A7A7A7] mt-1.5 truncate">
                    {dashboardData.avgAll >= 80 ? "Yüksək keyfiyyət" : dashboardData.avgAll >= 65 ? "Normal diapazon" : dashboardData.avgAll > 0 ? "Dəstək lazımdır" : "Məlumat yoxdur"}
                  </div>
                </div>
                <ScoreRing score={dashboardData.avgAll} max={100} size={48} />
              </div>

              {/* KPI 4: 65 baldan aşağı nəticələrin sayı */}
              <div className="col-span-6 lg:col-span-3 gd-card gd-card-hover p-4 flex flex-col justify-between">
                <div className="flex items-center justify-between gap-2">
                  <span className="gd-overline text-[#A7A7A7]">65 baldan aşağı</span>
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${dashboardData.lowScoreObs.length === 0
                      ? "bg-[#1DB954]/15 text-[#1DB954]"
                      : "bg-[#E22134]/15 text-[#E22134]"
                    }`}>
                    <Icon name="alert" size={15} />
                  </span>
                </div>
                <div className="mt-3">
                  <div className={`gd-mono text-3xl font-bold leading-none ${dashboardData.lowScoreObs.length > 0 ? "text-[#E22134]" : "text-[#1DB954]"
                    }`}>
                    {dashboardData.lowScoreObs.length}
                  </div>
                  <div className="text-[11px] text-[#A7A7A7] mt-1.5 truncate">
                    {dashboardData.lowScoreObs.length > 0 ? "Metodiki dəstək tələb edir" : "Aşağı nəticə yoxdur"}
                  </div>
                </div>
              </div>
            </div>

            {/* ROW 3: MONTHLY LISTENING CHART (Seqment Matris & Lollipop Xətti + Seçilmiş Ay Paneli) */}
            <MonthlyListeningChart
              data={dashboardData.monthlyDynamics.map((m) => ({
                key: m.shortLabel,
                ym: m.ym,
                label: m.fullLabel,
                count: m.count,
                avgScore: m.avg
              }))}
              academicYear={academicYearFilter === "all" ? "Bütün tədris illəri" : `${academicYearFilter} tədris ili`}
              maxScore={100}
              selectedMonth={
                monthFilter === "all"
                  ? null
                  : (dashboardData.monthlyDynamics.find((m) => m.ym === monthFilter)?.shortLabel || null)
              }
              onSelectMonth={(monthKey) => {
                if (!monthKey) {
                  setMonthFilter("all");
                  setSelectedTeacher(null);
                  return;
                }
                const found = dashboardData.monthlyDynamics.find((m) => m.shortLabel === monthKey);
                setMonthFilter(found ? found.ym : "all");
                setSelectedTeacher(null);
              }}
              lightMode={lightMode}
            />

            {/* BENTO ROW 2: 8-Col Area Chart + 4-Col Alerts Section */}
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-12 lg:col-span-8 gd-card p-5 space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-base font-bold text-white flex flex-wrap items-center gap-2">
                      <span>{chartMode === "criteria" ? "11 ARTİ Meyarı üzrə Orta Bal" : "Son Dərslər üzrə Bal Dinamikası"}</span>
                      {selectedTeacher && (
                        <span className="px-2.5 py-0.5 rounded-full bg-[#1DB954]/15 text-[#4ADE80] text-xs font-bold">
                          {selectedTeacher} ({chartObs.length} dərs)
                        </span>
                      )}
                    </h2>
                    <p className="text-xs text-[#A7A7A7] mt-0.5">
                      {selectedTeacher
                        ? `${selectedTeacher} üzrə fərdi ARTİ göstəriciləri`
                        : chartMode === "criteria"
                          ? "M1–M11 meyarlarının 4.0 ballıq şkala üzrə ümumi profili"
                          : "Xronoloji ardıcıllıqla 100 ballıq yekun göstəricilər"}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <button
                      type="button"
                      onClick={() => setSelectedTeacher(null)}
                      className={`gd-chip !py-1.5 !px-3 !text-xs ${!selectedTeacher ? "gd-chip-active" : ""}`}
                    >
                      Hamısı (Orta)
                    </button>
                    <button
                      type="button"
                      onClick={() => setChartMode("criteria")}
                      className={`gd-chip !py-1.5 !px-3 !text-xs ${chartMode === "criteria" ? "gd-chip-active" : ""}`}
                    >
                      11 Meyar
                    </button>
                    <button
                      type="button"
                      onClick={() => setChartMode("trend")}
                      className={`gd-chip !py-1.5 !px-3 !text-xs ${chartMode === "trend" ? "gd-chip-active" : ""}`}
                    >
                      Dinamika
                    </button>
                  </div>
                </div>

                <AreaTrendChart
                  data={chartMode === "criteria" ? activeCriteriaStats : activeTrendPoints}
                  maxVal={chartMode === "criteria" ? 4 : 100}
                  unit={chartMode === "criteria" ? "/ 4.0" : "/ 100"}
                />

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 pt-2">
                  {activeCriteriaStats.map((cs) => (
                    <div key={cs.id} className="px-3 py-2 rounded-[4px] bg-[#282828]/70 flex items-center justify-between gap-2">
                      <span className="text-xs text-[#B3B3B3] truncate" title={cs.fullLabel}>
                        <b className="text-white mr-1.5 gd-mono">{cs.label}</b>
                        {cs.fullLabel.replace(/^\d+\.\s*/, "")}
                      </span>
                      <span className={`gd-mono text-xs font-bold shrink-0 ${cs.value >= 3.2 ? "text-[#1DB954]" : cs.value >= 2.6 ? "text-[#F59B23]" : cs.value > 0 ? "text-[#E22134]" : "text-[#535353]"
                        }`}>
                        {cs.value ? cs.value.toFixed(1) : "—"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right 4-Col: For School -> Sürətli Müəllim Seçimi (beside chart for zero-scroll switching); For RTŞ -> Diqqət Mərkəzi */}
              {!isRts ? (
                <div className="col-span-12 lg:col-span-4 gd-card p-4 flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-base font-bold text-white">Müəllim üzrə Sürətli Keçid</h2>
                    {selectedTeacher && (
                      <button
                        type="button"
                        onClick={() => setSelectedTeacher(null)}
                        className="gd-btn-ghost text-[11px] font-bold uppercase tracking-wider shrink-0"
                      >
                        Sıfırla
                      </button>
                    )}
                  </div>

                  {dashboardData.scopedObs.length === 0 ? (
                    <div className="py-10 text-center space-y-3 flex-1 flex flex-col items-center justify-center">
                      <div className="text-xs text-[#A7A7A7]">Bu dövr üzrə hələ dərs dinləməsi əlavə edilməyib.</div>
                      <button
                        type="button"
                        onClick={() => { resetForm(); setTab("new"); }}
                        className="gd-btn-primary !h-8 !px-4 !text-[11px]"
                      >
                        İLK DƏRS DİNLƏMƏNİ ƏLAVƏ ET
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-1.5 flex-1 overflow-y-auto max-h-[380px] pr-1">
                      {dashboardData.scopedObs.slice(0, 12).map((obs) => {
                        const isPicked = selectedTeacher === obs.teacher_name;
                        return (
                          <div
                            key={obs.id}
                            onClick={() => setSelectedTeacher((prev) => (prev === obs.teacher_name ? null : obs.teacher_name))}
                            className={`gd-row !min-h-[44px] !py-2 !px-2.5 group flex items-center justify-between gap-2 cursor-pointer ${isPicked ? "bg-[#1DB954]/12 ring-1 ring-[#1DB954]/45" : ""
                              }`}
                            title="Qrafikdə bu müəllimin göstəricilərinə bax"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <div className={`w-8 h-8 rounded-[6px] gd-mono text-[11px] font-bold flex items-center justify-center shrink-0 transition ${isPicked ? "bg-[#1DB954] text-white" : "bg-[#282828] group-hover:bg-[#1DB954] text-white"
                                }`}>
                                {obs.grade}
                              </div>
                              <div className="min-w-0">
                                <div className={`text-xs font-bold truncate transition ${isPicked ? "text-[#4ADE80]" : "text-white group-hover:text-[#1DB954]"
                                  }`}>
                                  {obs.teacher_name}
                                </div>
                                <div className="text-[11px] text-[#A7A7A7] truncate">
                                  {obs.subject} • <span className="gd-mono">{obs.lesson_date}</span>
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <span className={`gd-mono text-xs font-bold ${scoreTextColor(obs.total_score)}`}>
                                {obs.total_score}
                              </span>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setViewingObs(obs);
                                }}
                                className="gd-btn-secondary !h-7 !px-2 !text-[11px] flex items-center gap-1"
                                title="Müşahidəyə ətraflı bax"
                              >
                                <Icon name="eye" size={12} />
                                <span>Bax</span>
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              ) : (
                <div className="col-span-12 lg:col-span-4 gd-card p-4 flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <h2 className="text-base font-bold text-white">Diqqət Mərkəzi</h2>
                      {selectedTeacher && (
                        <div className="text-xs text-[#4ADE80] font-semibold truncate">{selectedTeacher}</div>
                      )}
                    </div>
                    <span className={`gd-mono px-2.5 py-0.5 rounded-full text-xs font-bold shrink-0 ${alertCount > 0 ? "bg-[#E22134] text-white" : "bg-[#1DB954]/20 text-[#1DB954]"
                      }`}>
                      {alertCount}
                    </span>
                  </div>

                  <div className="space-y-2.5 flex-1 overflow-y-auto max-h-[360px] pr-1">
                    {alertCount === 0 ? (
                      <div className="p-4 rounded-[8px] bg-[#282828] space-y-1.5">
                        <div className="text-sm font-bold text-[#1DB954] flex items-center gap-2">
                          <Icon name="checkCircle" size={16} />
                          <span>Göstəricilər qaydasındadır</span>
                        </div>
                        <p className="text-xs text-[#A7A7A7] leading-relaxed">
                          Seçilmiş dövrdə aşağı nəticə (&lt;65 bal) və ya zəif meyar (&lt;2.8) aşkarlanmayıb.
                        </p>
                      </div>
                    ) : (
                      <>
                        {dashboardData.inactiveSchools > 0 && (
                          <div className="p-3.5 rounded-[12px] bg-[#181818] border border-[#282828] space-y-2">
                            <div className="flex items-center justify-between gap-2 text-xs font-bold text-white">
                              <span className="flex items-center gap-2 min-w-0">
                                <span className="w-2 h-2 rounded-full bg-[#F59B23] shrink-0" />
                                <span className="truncate">Müşahidə daxil etməyən məktəb</span>
                              </span>
                              <span className="gd-mono px-2 py-0.5 rounded-full bg-[#F59B23]/12 text-[#F59B23] text-[11px] shrink-0">
                                {dashboardData.inactiveSchools} / {SCHOOLS.length}
                              </span>
                            </div>
                            <div className="text-xs text-[#A7A7A7]">
                              {formatMonthLabel(monthFilter)} üzrə hələ qeyd yoxdur.
                            </div>
                          </div>
                        )}
                        {activeWeakCriteria.map((wc) => (
                          <div key={wc.id} className="p-3.5 rounded-[12px] bg-[#181818] border border-[#282828] space-y-2">
                            <div className="flex items-center justify-between gap-2 text-xs font-bold text-white">
                              <span className="flex items-center gap-2 min-w-0">
                                <span className="w-2 h-2 rounded-full bg-[#F59B23] shrink-0" />
                                <span className="truncate">{wc.fullLabel}</span>
                              </span>
                              <span className="gd-mono px-2 py-0.5 rounded-full bg-[#F59B23]/12 text-[#F59B23] text-[11px] shrink-0">
                                {wc.value.toFixed(1)} / 4
                              </span>
                            </div>
                            <div className="w-full h-1 rounded-full bg-[#282828] overflow-hidden">
                              <div className="h-full rounded-full bg-[#F59B23]" style={{ width: `${Math.min(100, Math.round((wc.value / 4) * 100))}%` }} />
                            </div>
                            <div className="text-xs text-[#A7A7A7]">Metodiki dəstək tövsiyə olunur</div>
                          </div>
                        ))}
                        {activeLowScoreObs.slice(0, 5).map((obs) => (
                          <div
                            key={obs.id}
                            onClick={() => setViewingObs(obs)}
                            className="p-3.5 rounded-[12px] bg-[#181818] hover:bg-[#222222] border border-[#282828] space-y-1.5 cursor-pointer transition"
                          >
                            <div className="flex items-center justify-between gap-2 text-xs font-bold text-white">
                              <span className="flex items-center gap-2 min-w-0">
                                <span className="w-2 h-2 rounded-full bg-[#E22134] shrink-0" />
                                <span className="truncate">{obs.teacher_name}</span>
                              </span>
                              <span className="gd-mono px-2 py-0.5 rounded-full bg-[#E22134]/12 text-[#E22134] text-[11px] shrink-0">
                                {obs.total_score} / 100
                              </span>
                            </div>
                            <div className="text-xs text-[#A7A7A7] truncate">
                              {obs.subject} ({obs.grade}) • {obs.lesson_date}
                            </div>
                          </div>
                        ))}
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* BENTO ROW 3: For RTŞ -> 36 Schools Ranking; For School -> Full-Width Diqqət Mərkəzi */}
            {isRts ? (
              <div className="gd-card p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-base font-bold text-white">
                    Məktəblər üzrə Reytinq və İcra
                  </h2>
                  <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                    {[
                      { id: "all", label: `Hamısı (${SCHOOLS.length})` },
                      { id: "tam_orta", label: "Tam orta (35)" },
                      { id: "umumi_orta", label: "Ümumi orta (2)" }
                    ].map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setSchoolTypeFilter(f.id)}
                        className={`gd-chip whitespace-nowrap ${schoolTypeFilter === f.id ? "gd-chip-active" : ""}`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Column Header */}
                <div className="hidden md:grid grid-cols-12 gap-3 px-4 pb-2 border-b border-[#282828] gd-overline text-[#A7A7A7]">
                  <div className="col-span-5"># • Məktəb</div>
                  <div className="col-span-2 text-center">Direktor</div>
                  <div className="col-span-2 text-center">Dərs Müdiri</div>
                  <div className="col-span-1 text-center">Cəmi</div>
                  <div className="col-span-2 text-right">Orta Bal</div>
                </div>

                <div className="space-y-1">
                  {dashboardData.bySchool.map((s, idx) => (
                    <div
                      key={s.id}
                      onClick={() => { setSelectedSchoolFilter(s.id); setTab("list"); }}
                      className="gd-row group grid grid-cols-12 items-center gap-3 cursor-pointer"
                    >
                      <div className="col-span-8 md:col-span-5 flex items-center gap-3.5 min-w-0">
                        <div className="w-10 h-10 rounded-[4px] bg-[#282828] group-hover:bg-[#1DB954] group-hover:text-white text-[#A7A7A7] gd-mono text-xs font-bold flex items-center justify-center shrink-0 transition">
                          {idx + 1}
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-bold text-white group-hover:text-[#1DB954] truncate transition">
                            {s.name}
                          </div>
                          <div className="text-xs text-[#A7A7A7]">
                            {s.type === "umumi_orta" ? "Ümumi orta (1–9)" : "Tam orta (1–11)"}
                          </div>
                        </div>
                      </div>
                      <div className="hidden md:block col-span-2 text-center gd-mono text-sm text-[#A7A7A7]">{s.dirCount}</div>
                      <div className="hidden md:block col-span-2 text-center gd-mono text-sm text-[#A7A7A7]">{s.depCount}</div>
                      <div className="col-span-2 md:col-span-1 text-center gd-mono text-sm font-bold text-white">{s.total}</div>
                      <div className="col-span-2 text-right">
                        <span className={`gd-mono text-sm font-bold ${scoreTextColor(s.avg)}`}>
                          {s.avg ? `${s.avg}/100` : "—"}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="gd-card p-5 space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h2 className="text-base font-bold text-white">Diqqət Mərkəzi</h2>
                    {selectedTeacher && (
                      <span className="px-2.5 py-0.5 rounded-full bg-[#1DB954]/15 text-[#4ADE80] text-xs font-bold">
                        {selectedTeacher}
                      </span>
                    )}
                  </div>
                  <span className={`gd-mono px-2.5 py-0.5 rounded-full text-xs font-bold shrink-0 ${alertCount > 0 ? "bg-[#E22134] text-white" : "bg-[#1DB954]/20 text-[#1DB954]"
                    }`}>
                    {alertCount}
                  </span>
                </div>

                {alertCount === 0 ? (
                  <div className="p-4 rounded-[12px] bg-[#181818] border border-[#282828] flex items-center gap-3">
                    <Icon name="checkCircle" size={18} className="text-[#1DB954]" />
                    <div>
                      <div className="text-sm font-bold text-[#1DB954]">
                        {selectedTeacher ? "Diqqət tələb edən meyar yoxdur" : "Göstəricilər qaydasındadır"}
                      </div>
                      <p className="text-xs text-[#A7A7A7] mt-0.5">
                        {selectedTeacher
                          ? `${selectedTeacher} üzrə aşağı bal (<65) və ya zəif meyar (<2.8) qeydə alınmayıb.`
                          : "Seçilmiş dövrdə aşağı nəticə (<65 bal) və ya zəif meyar (<2.8) aşkarlanmayıb."}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {activeWeakCriteria.map((wc) => (
                      <div key={wc.id} className="p-3.5 rounded-[12px] bg-[#181818] border border-[#282828] space-y-2">
                        <div className="flex items-center justify-between gap-2 text-xs font-bold text-white">
                          <span className="flex items-center gap-2 min-w-0">
                            <span className="w-2 h-2 rounded-full bg-[#F59B23] shrink-0" />
                            <span className="truncate">{wc.fullLabel}</span>
                          </span>
                          <span className="gd-mono px-2 py-0.5 rounded-full bg-[#F59B23]/12 text-[#F59B23] text-[11px] shrink-0">
                            {wc.value.toFixed(1)} / 4
                          </span>
                        </div>
                        <div className="w-full h-1 rounded-full bg-[#282828] overflow-hidden">
                          <div className="h-full rounded-full bg-[#F59B23]" style={{ width: `${Math.min(100, Math.round((wc.value / 4) * 100))}%` }} />
                        </div>
                        <div className="text-xs text-[#A7A7A7]">
                          {selectedTeacher ? `${selectedTeacher} — metodiki dəstək tövsiyə olunur` : "Metodiki dəstək tövsiyə olunur"}
                        </div>
                      </div>
                    ))}

                    {activeLowScoreObs.slice(0, 6).map((obs) => (
                      <div
                        key={obs.id}
                        onClick={() => setViewingObs(obs)}
                        className="p-3.5 rounded-[12px] bg-[#181818] hover:bg-[#222222] border border-[#282828] space-y-1.5 cursor-pointer transition"
                      >
                        <div className="flex items-center justify-between gap-2 text-xs font-bold text-white">
                          <span className="flex items-center gap-2 min-w-0">
                            <span className="w-2 h-2 rounded-full bg-[#E22134] shrink-0" />
                            <span className="truncate">{obs.teacher_name}</span>
                          </span>
                          <span className="gd-mono px-2 py-0.5 rounded-full bg-[#E22134]/12 text-[#E22134] text-[11px] shrink-0">
                            {obs.total_score} / 100
                          </span>
                        </div>
                        <div className="text-xs text-[#A7A7A7] truncate">
                          {obs.subject} ({obs.grade}) • {obs.lesson_date}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ROW 5: MÜƏLLİMLƏR, FƏNLƏR VƏ SİNİFLƏR ÜZRƏ STATİSTİK TƏHLİL */}
            <div className="gd-card p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-bold text-white">Statistik Təhlil</h2>
                  <p className="text-xs text-[#A7A7A7] mt-0.5">
                    Müəllimlər, fənlər və siniflər üzrə orta ARTİ balı və dinləmə göstəriciləri
                  </p>
                </div>
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                  {[
                    { id: "teachers", label: `Müəllimlər (${dashboardData.byTeacher.length})` },
                    { id: "subjects", label: `Fənlər (${dashboardData.bySubject.length})` },
                    { id: "grades", label: `Siniflər (${dashboardData.byGrade.length})` }
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setAnalysisTab(t.id)}
                      className={`gd-chip whitespace-nowrap !py-1.5 !px-3 !text-xs ${analysisTab === t.id ? "gd-chip-active" : ""}`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              {analysisRows.length === 0 ? (
                <div className="py-8 text-center rounded-[12px] bg-[#181818] border border-[#282828] text-xs text-[#A7A7A7]">
                  Seçilmiş dövr üzrə statistik təhlil üçün məlumat yoxdur.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {analysisRows.map((item) => {
                    const isPickedTeacher = analysisTab === "teachers" && selectedTeacher === item.name;
                    return (
                      <div
                        key={item.name}
                        onClick={() => {
                          if (analysisTab === "teachers") {
                            setSelectedTeacher((prev) => (prev === item.name ? null : item.name));
                          }
                        }}
                        className={`p-3.5 rounded-[12px] bg-[#181818] border border-[#282828] space-y-2.5 transition ${analysisTab === "teachers" ? "cursor-pointer hover:border-[#1DB954]/50" : ""
                          } ${isPickedTeacher ? "ring-1 ring-[#1DB954] bg-[#1DB954]/10" : ""}`}
                        title={analysisTab === "teachers" ? "Qrafikdə bu müəllimi göstər" : ""}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className={`text-sm font-bold truncate ${isPickedTeacher ? "text-[#4ADE80]" : "text-white"}`}>
                              {item.name}
                            </div>
                            <div className="text-[11px] text-[#A7A7A7] truncate mt-0.5">
                              {item.meta || "—"} • <span className="gd-mono">{item.count} dərs</span>
                            </div>
                          </div>
                          <span className={`gd-mono text-sm font-bold shrink-0 ${scoreTextColor(item.avg)}`}>
                            {item.avg}/100
                          </span>
                        </div>

                        <div className="w-full h-1.5 rounded-full bg-[#282828] overflow-hidden">
                          <div
                            style={{ width: `${Math.min(100, Math.max(4, item.avg))}%` }}
                            className={`h-full rounded-full transition-all ${item.avg >= 80 ? "bg-[#1DB954]" : item.avg >= 65 ? "bg-[#F59B23]" : "bg-[#E22134]"
                              }`}
                          />
                        </div>

                        <div className="flex items-center justify-between text-[11px] text-[#A7A7A7] gd-mono">
                          <span>Min: {item.min} • Maks: {item.max}</span>
                          {item.lowCount > 0 ? (
                            <span className="text-[#E22134] font-bold">{item.lowCount} &lt;65</span>
                          ) : (
                            <span className="text-[#1DB954]">Normal</span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* ROW 6: SON DƏRS DİNLƏMƏLƏRİ (CƏDVƏL FORMASINDA) */}
            <div className="gd-card p-5 space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-base font-bold text-white">Son Dərs Dinləmələri</h2>
                  <p className="text-xs text-[#A7A7A7] mt-0.5">
                    Seçilmiş tədris ili və ay üzrə qeydə alınmış son dinləmələrin cədvəli ({dashboardData.scopedObs.length})
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setTab("list")}
                  className="gd-btn-secondary !h-8 !px-3.5 !text-xs font-bold"
                >
                  Tam Arxivə Keç ({visibleObservations.length})
                </button>
              </div>

              {dashboardData.scopedObs.length === 0 ? (
                <div className="py-10 text-center rounded-[12px] bg-[#181818] border border-[#282828] space-y-3">
                  <div className="text-sm font-semibold text-[#A7A7A7]">
                    Seçilmiş dövr üzrə heç bir dərs dinləməsi tapılmadı.
                  </div>
                  {!isRts && (
                    <button
                      type="button"
                      onClick={() => { resetForm(); setTab("new"); }}
                      className="gd-btn-primary !h-9 !px-5 !text-xs mx-auto"
                    >
                      <Icon name="plus" size={14} />
                      <span>YENİ DƏRS DİNLƏMƏ ƏLAVƏ ET</span>
                    </button>
                  )}
                </div>
              ) : (
                <div className="overflow-x-auto -mx-2 px-2">
                  <table className="w-full text-left border-collapse min-w-[680px]">
                    <thead>
                      <tr className="border-b border-[#282828] text-[11px] uppercase tracking-wider text-[#A7A7A7]">
                        <th className="py-2.5 px-3 font-bold">Tarix</th>
                        <th className="py-2.5 px-3 font-bold">Müəllim</th>
                        {isRts && <th className="py-2.5 px-3 font-bold">Məktəb</th>}
                        <th className="py-2.5 px-3 font-bold">Sinif</th>
                        <th className="py-2.5 px-3 font-bold">Fənn</th>
                        <th className="py-2.5 px-3 font-bold">Mövzu</th>
                        <th className="py-2.5 px-3 font-bold text-right">ARTİ Balı</th>
                        <th className="py-2.5 px-3 font-bold text-right">Əməliyyat</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#282828]/70 text-xs">
                      {dashboardData.scopedObs.slice(0, 15).map((obs) => {
                        const isPicked = selectedTeacher === obs.teacher_name;
                        return (
                          <tr
                            key={obs.id}
                            onClick={() => setSelectedTeacher((prev) => (prev === obs.teacher_name ? null : obs.teacher_name))}
                            className={`transition cursor-pointer hover:bg-[#282828]/60 ${isPicked ? "bg-[#1DB954]/10" : ""
                              }`}
                            title="Sətirə klikləyərək qrafikdə bu müəllimi seçin"
                          >
                            <td className="py-3 px-3 gd-mono text-[#52677D] whitespace-nowrap">{obs.lesson_date}</td>
                            <td className={`py-3 px-3 whitespace-nowrap ${isPicked ? "text-[#1769AA] font-bold" : "txt-teacher"}`}>
                              {obs.teacher_name}
                            </td>
                            {isRts && (
                              <td className="py-3 px-3 text-[#52677D] max-w-[180px] truncate">{getSchoolName(obs.school_id)}</td>
                            )}
                            <td className="py-3 px-3 whitespace-nowrap">
                              <span className="px-2 py-0.5 rounded-[6px] bg-[#282828] gd-mono font-bold text-white">
                                {obs.grade}
                              </span>
                            </td>
                            <td className="py-3 px-3 txt-subject whitespace-nowrap">{obs.subject}</td>
                            <td className="py-3 px-3 txt-topic max-w-[240px] truncate" title={obs.topic}>
                              {obs.topic || "—"}
                            </td>
                            <td className="py-3 px-3 text-right whitespace-nowrap">
                              <span className={`gd-mono font-bold px-2 py-0.5 rounded-full ${obs.total_score >= 80
                                  ? "bg-[#1DB954]/15 text-[#4ADE80]"
                                  : obs.total_score >= 65
                                    ? "bg-[#F59B23]/15 text-[#F59B23]"
                                    : "bg-[#E22134]/15 text-[#E22134]"
                                }`}>
                                {obs.total_score} / 100
                              </span>
                            </td>
                            <td className="py-3 px-3 text-right whitespace-nowrap">
                              <button
                                type="button"
                                onClick={(e) => { e.stopPropagation(); setViewingObs(obs); }}
                                className="gd-btn-secondary !h-7 !px-2.5 !text-[11px] inline-flex items-center gap-1"
                              >
                                <Icon name="eye" size={12} />
                                <span>Bax</span>
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        );
      };

      return (
        <>
          <PrintReport obs={printObs} />

          <div className="no-print min-h-screen text-white flex flex-col" style={{ overflowX: "clip" }}>
            {updateBannerEl}
            {/* Toast */}
            {toast && (
              <div className={`fixed top-5 right-5 z-50 px-5 py-3 rounded-full text-white text-xs font-bold uppercase tracking-wider shadow-2xl flex items-center gap-2 ${toast.toLowerCase().includes("xəta") ? "bg-[#E22134]" : "bg-[#1DB954]"
                }`}>
                <Icon name={toast.toLowerCase().includes("xəta") ? "alert" : "check"} size={16} />
                <span>{toast}</span>
              </div>
            )}

            <div className="flex flex-1 min-h-0">
              {/* MAIN CONTENT AREA (Clean, compact full-width layout) */}
              <div className="flex-1 pb-12 min-w-0">
                {/* ARTİ MONITORING — 3D CONCAVE–CONVEX FUTURISTIC HEADER */}
                <div className="sticky top-2.5 sm:top-3 z-50 px-2.5 sm:px-5 pt-2.5 sm:pt-3">
                  <header className="arti-navbar max-w-[1440px] mx-auto relative">
                    <div className="flex items-stretch justify-between min-h-[52px] md:min-h-[60px] lg:min-h-[66px]">
                      {/* LEFT CONVEX WING: Raised 3D Sculpted Royal-Navy to Electric-Blue Wing */}
                      <div className="arti-brand-wing">
                        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 280 72" preserveAspectRatio="none" aria-hidden="true">
                          <defs>
                            <linearGradient id="artiBrandGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#041545" />
                              <stop offset="52%" stopColor="#0B39A2" />
                              <stop offset="100%" stopColor="#186DF7" />
                            </linearGradient>
                            <linearGradient id="artiBrandGloss" x1="0%" y1="0%" x2="0%" y2="100%">
                              <stop offset="0%" stopColor="#BAE6FD" stopOpacity="0.34" />
                              <stop offset="42%" stopColor="#FFFFFF" stopOpacity="0" />
                              <stop offset="100%" stopColor="#020B26" stopOpacity="0.38" />
                            </linearGradient>
                          </defs>
                          <path d="M0,0 L276,0 C248,0 242,72 214,72 L0,72 Z" fill="url(#artiBrandGrad)" />
                          <path d="M0,0 L276,0 C248,0 242,72 214,72 L0,72 Z" fill="url(#artiBrandGloss)" />
                          <path d="M276,0 C248,0 242,72 214,72" fill="none" stroke="rgba(125,211,252,0.65)" strokeWidth="2" />
                        </svg>
                        <img
                          src="/logo.png"
                          alt="Babək RTŞ • ARTİ Monitoring"
                          className="h-8 md:h-9 lg:h-11 w-auto object-contain shrink-0 relative z-10 drop-shadow-[0_3px_10px_rgba(0,0,0,0.40)]"
                        />
                        <div className="pr-1.5 sm:pr-2 relative z-10 min-w-0">
                          <div className="arti-brand-title truncate">Babək RTŞ</div>
                          <div className="arti-brand-sub truncate">{isRts ? "ARTİ Monitoring • Admin" : "ARTİ Monitoring"}</div>
                        </div>
                      </div>

                      {/* CONCAVE CENTER CHANNEL: Visible on Tablet (md+) & Desktop */}
                      <div className="hidden md:flex arti-concave-center">
                        <nav className="flex flex-1 items-center justify-evenly gap-1 lg:gap-2 min-w-0 overflow-x-auto no-scrollbar px-1">
                          {isRts ? (
                            <button
                              onClick={() => setTab("center")}
                              className={`arti-nav-pill ${tab === "center" && !teachersModalOpen ? "arti-nav-pill-active" : ""}`}
                            >
                              <Icon name="home" size={14} />
                              <span>Rayon İcmalı</span>
                            </button>
                          ) : (
                            <>
                              <button
                                onClick={() => setTab("overview")}
                                className={`arti-nav-pill ${tab === "overview" && !teachersModalOpen ? "arti-nav-pill-active" : ""}`}
                              >
                                <Icon name="home" size={14} />
                                <span>Analitika</span>
                              </button>
                              <span className="arti-menu-sep" aria-hidden="true" />
                              <button
                                onClick={() => { resetForm(); setTab("new"); }}
                                className={`arti-nav-pill ${tab === "new" && !teachersModalOpen ? "arti-nav-pill-active" : ""}`}
                              >
                                <Icon name="plus" size={14} />
                                <span>Yeni Dərs Dinləmə</span>
                              </button>
                            </>
                          )}
                          <span className="arti-menu-sep" aria-hidden="true" />
                          <button
                            onClick={() => setTab("list")}
                            className={`arti-nav-pill ${tab === "list" && !teachersModalOpen ? "arti-nav-pill-active" : ""}`}
                          >
                            <Icon name="folder" size={14} />
                            <span>Arxiv</span>
                            <span className="gd-mono text-[11px] opacity-80">({visibleObservations.length})</span>
                          </button>
                          {!isRts && (
                            <>
                              <span className="arti-menu-sep" aria-hidden="true" />
                              <button
                                type="button"
                                onClick={() => setTeachersModalOpen(true)}
                                className={`arti-nav-pill ${teachersModalOpen ? "arti-nav-pill-active" : ""}`}
                                title="Məktəbin müəllim siyahısı (Excel yüklə)"
                              >
                                <Icon name="users" size={14} />
                                <span>Müəllimlər</span>
                                <span className="gd-mono text-[11px] opacity-80">({mySchoolTeachers.length})</span>
                              </button>
                            </>
                          )}
                        </nav>

                        <span className="arti-menu-sep !mr-2" aria-hidden="true" />

                        {/* Light / Dark Mode Toggle inside Concave Center Right */}
                        <button
                          type="button"
                          onClick={toggleTheme}
                          className="arti-nav-icon-btn mr-0.5"
                          title={lightMode ? "Qaranlıq rejimə keç" : "İşıqlı rejimə keç"}
                        >
                          <Icon name={lightMode ? "sun" : "moon"} size={15} />
                        </button>
                      </div>

                      {/* MOBILE CONCAVE BRIDGE (< md): Compact recessed spacer with subtle active tab label on >= 430px */}
                      <div className="flex md:hidden flex-1 min-w-[8px] items-center justify-center px-1">
                        <span className="hidden min-[440px]:inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#1E82FF]/20 text-[#93C5FD] border border-[#38BDF8]/30 truncate max-w-[130px]">
                          {teachersModalOpen ? "Müəllimlər" : tab === "new" ? "Yeni Dərs" : tab === "list" ? "Arxiv" : isRts ? "Rayon İcmalı" : "Analitika"}
                        </span>
                      </div>

                      {/* RIGHT CONVEX WING: Raised 3D Mirrored Profile Wing */}
                      <div className="arti-profile-wing">
                        <div className="arti-profile-wing-bg">
                          <svg className="w-full h-full" viewBox="0 0 260 72" preserveAspectRatio="none" aria-hidden="true">
                            <defs>
                              <linearGradient id="artiProfileGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="#186DF7" />
                                <stop offset="48%" stopColor="#0B39A2" />
                                <stop offset="100%" stopColor="#041545" />
                              </linearGradient>
                              <linearGradient id="artiProfileGloss" x1="0%" y1="0%" x2="0%" y2="100%">
                                <stop offset="0%" stopColor="#BAE6FD" stopOpacity="0.34" />
                                <stop offset="42%" stopColor="#FFFFFF" stopOpacity="0" />
                                <stop offset="100%" stopColor="#020B26" stopOpacity="0.38" />
                              </linearGradient>
                            </defs>
                            <path d="M4,0 L260,0 L260,72 L48,72 C22,72 18,0 4,0 Z" fill="url(#artiProfileGrad)" />
                            <path d="M4,0 L260,0 L260,72 L48,72 C22,72 18,0 4,0 Z" fill="url(#artiProfileGloss)" />
                            <path d="M4,0 C18,0 22,72 48,72" fill="none" stroke="rgba(125,211,252,0.65)" strokeWidth="2" />
                          </svg>
                        </div>

                        {/* User Profile Dropdown */}
                        <div className="relative z-10 shrink-0">
                          <button
                            type="button"
                            onClick={() => { setUserMenuOpen((v) => !v); setMobileNavOpen(false); }}
                            className="arti-profile-btn"
                          >
                            <span className="arti-avatar">
                              {(user.full_name || "İ")[0].toUpperCase()}
                            </span>
                            <span className="hidden xl:inline max-w-[140px] truncate">{user.full_name}</span>
                            <Icon name="chevronDown" size={13} className={userMenuOpen ? "rotate-180 transition" : "transition"} />
                          </button>

                          {userMenuOpen && (
                            <>
                              <div className="fixed inset-0 z-40" onClick={() => setUserMenuOpen(false)} />
                              <div className="m3-menu absolute right-0 mt-3 w-64 max-w-[calc(100vw-24px)] z-50 space-y-1 p-2">
                                {/* Profil məlumatları */}
                                <div className="flex items-center gap-3 px-2.5 py-2.5 border-b border-[#282828] mb-1">
                                  <span className="arti-avatar !w-9 !h-9 !text-sm">
                                    {(user.full_name || "İ")[0].toUpperCase()}
                                  </span>
                                  <div className="min-w-0">
                                    <div className="text-sm font-bold text-white truncate">{user.full_name}</div>
                                    <div className="text-[11px] text-[#A7A7A7] truncate">
                                      {getRoleLabel(user.role)} {!isRts ? `• ${getSchoolName(user.school_id)}` : ""}
                                    </div>
                                  </div>
                                </div>

                                {/* Parametrlər */}
                                <button
                                  type="button"
                                  onClick={() => { setUserMenuOpen(false); setHeaderInfoModal("settings"); }}
                                  className="m3-menu-item"
                                >
                                  <span className="flex items-center gap-2.5">
                                    <Icon name="sliders" size={15} className="text-[#1E82FF]" />
                                    <span className="text-[13px] font-medium">Parametrlər</span>
                                  </span>
                                </button>

                                {/* İşıqlı / Qaranlıq rejim */}
                                <button
                                  type="button"
                                  onClick={() => toggleTheme()}
                                  className="m3-menu-item"
                                >
                                  <span className="flex items-center gap-2.5">
                                    <Icon name={lightMode ? "sun" : "moon"} size={15} className="text-[#1E82FF]" />
                                    <span className="text-[13px] font-medium">İşıqlı / Qaranlıq rejim</span>
                                  </span>
                                  <span
                                    className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${lightMode ? "bg-[#1E82FF]" : "bg-[#334155]"}`}
                                  >
                                    <span
                                      className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow transition-transform ${lightMode ? "translate-x-[18px]" : "translate-x-[3px]"}`}
                                    />
                                  </span>
                                </button>

                                {/* Təhlükəsizlik */}
                                <button
                                  type="button"
                                  onClick={() => { setUserMenuOpen(false); setHeaderInfoModal("security"); }}
                                  className="m3-menu-item"
                                >
                                  <span className="flex items-center gap-2.5">
                                    <Icon name="shield" size={15} className="text-[#1E82FF]" />
                                    <span className="text-[13px] font-medium">Təhlükəsizlik</span>
                                  </span>
                                </button>

                                {/* Haqqımızda */}
                                <button
                                  type="button"
                                  onClick={() => { setUserMenuOpen(false); setHeaderInfoModal("about"); }}
                                  className="m3-menu-item"
                                >
                                  <span className="flex items-center gap-2.5">
                                    <Icon name="info" size={15} className="text-[#1E82FF]" />
                                    <span className="text-[13px] font-medium">Haqqımızda</span>
                                  </span>
                                </button>

                                {/* Çıxış */}
                                <div className="border-t border-[#282828] my-1 pt-1">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setUserMenuOpen(false);
                                      if (user.mode === "cloud") getSupabaseClient()?.auth.signOut();
                                      setUser(null);
                                    }}
                                    className="m3-menu-item !text-[#E22134] hover:!bg-[#E22134]/15"
                                  >
                                    <span className="flex items-center gap-2.5">
                                      <Icon name="logout" size={15} />
                                      <span className="text-[13px] font-semibold">Çıxış</span>
                                    </span>
                                  </button>
                                </div>
                              </div>
                            </>
                          )}
                        </div>

                        {/* Mobile Menu Button (< md) */}
                        <button
                          type="button"
                          onClick={() => { setMobileNavOpen((v) => !v); setUserMenuOpen(false); }}
                          className="md:hidden relative z-10 arti-wing-icon-btn"
                          title="Menyu"
                          aria-label="Menyu"
                        >
                          <Icon name={mobileNavOpen ? "x" : "menu"} size={16} />
                        </button>
                      </div>
                    </div>

                    {/* MOBILE DROPDOWN MENU (< md) */}
                    {mobileNavOpen && (
                      <>
                        <div className="fixed inset-0 z-30 md:hidden" onMouseDown={() => setMobileNavOpen(false)} />
                        <div className="m3-menu md:hidden absolute left-0 right-0 mt-2 z-50 p-3 space-y-2">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                            {isRts ? (
                              <button
                                onClick={() => { setTab("center"); setMobileNavOpen(false); }}
                                className={`m3-menu-item ${tab === "center" && !teachersModalOpen ? "m3-menu-item-active" : ""}`}
                              >
                                <span className="flex items-center gap-2.5"><Icon name="home" size={15} /><span>Rayon İcmalı</span></span>
                              </button>
                            ) : (
                              <>
                                <button
                                  onClick={() => { setTab("overview"); setMobileNavOpen(false); }}
                                  className={`m3-menu-item ${tab === "overview" && !teachersModalOpen ? "m3-menu-item-active" : ""}`}
                                >
                                  <span className="flex items-center gap-2.5"><Icon name="home" size={15} /><span>Analitika</span></span>
                                </button>
                                <button
                                  onClick={() => { resetForm(); setTab("new"); setMobileNavOpen(false); }}
                                  className={`m3-menu-item ${tab === "new" && !teachersModalOpen ? "m3-menu-item-active" : ""}`}
                                >
                                  <span className="flex items-center gap-2.5"><Icon name="plus" size={15} /><span>Yeni Dərs Dinləmə</span></span>
                                </button>
                              </>
                            )}
                            <button
                              onClick={() => { setTab("list"); setMobileNavOpen(false); }}
                              className={`m3-menu-item ${tab === "list" && !teachersModalOpen ? "m3-menu-item-active" : ""}`}
                            >
                              <span className="flex items-center gap-2.5"><Icon name="folder" size={15} /><span>Arxiv</span></span>
                              <span className="gd-mono text-xs opacity-75">({visibleObservations.length})</span>
                            </button>
                            {!isRts && (
                              <button
                                type="button"
                                onClick={() => { setTeachersModalOpen(true); setMobileNavOpen(false); }}
                                className={`m3-menu-item ${teachersModalOpen ? "m3-menu-item-active" : ""}`}
                              >
                                <span className="flex items-center gap-2.5"><Icon name="users" size={15} /><span>Müəllimlər</span></span>
                                <span className="gd-mono text-xs opacity-75">({mySchoolTeachers.length})</span>
                              </button>
                            )}
                          </div>
                          <div className="border-t border-[#282828] pt-2">
                            <button
                              type="button"
                              onClick={() => toggleTheme()}
                              className="m3-menu-item"
                            >
                              <span className="flex items-center gap-2.5">
                                <Icon name={lightMode ? "sun" : "moon"} size={15} className="text-[#1E82FF]" />
                                <span className="text-[13px] font-medium">{lightMode ? "Qaranlıq rejimə keç" : "İşıqlı rejimə keç"}</span>
                              </span>
                              <span className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${lightMode ? "bg-[#1E82FF]" : "bg-[#334155]"}`}>
                                <span className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow transition-transform ${lightMode ? "translate-x-[18px]" : "translate-x-[3px]"}`} />
                              </span>
                            </button>
                          </div>
                        </div>
                      </>
                    )}
                  </header>
                </div>

                {/* HEADER PROFILE INFO MODAL (Parametrlər / Təhlükəsizlik / Haqqımızda) */}
                {headerInfoModal && (
                  <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={() => setHeaderInfoModal(null)}>
                    <div className="gd-card w-full max-w-md p-6 space-y-4 relative" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-between border-b border-[#282828] pb-3">
                        <div className="flex items-center gap-2.5">
                          <span className="w-8 h-8 rounded-full bg-[#1E82FF]/15 text-[#1E82FF] flex items-center justify-center">
                            <Icon name={headerInfoModal === "settings" ? "sliders" : headerInfoModal === "security" ? "shield" : "info"} size={16} />
                          </span>
                          <h3 className="text-base font-bold text-white">
                            {headerInfoModal === "settings" ? "Parametrlər" : headerInfoModal === "security" ? "Təhlükəsizlik" : "Haqqımızda"}
                          </h3>
                        </div>
                        <button type="button" onClick={() => setHeaderInfoModal(null)} className="gd-btn gd-btn-ghost !p-1.5" aria-label="Bağla">
                          <Icon name="x" size={16} />
                        </button>
                      </div>

                      {headerInfoModal === "settings" && (
                        <div className="space-y-3 text-sm">
                          <div className="p-3 rounded-xl border border-[#282828] bg-[#181818]/60 space-y-1">
                            <div className="text-[11px] uppercase tracking-wider text-[#A7A7A7] font-semibold">Hesab məlumatı</div>
                            <div className="font-bold text-white">{user.full_name}</div>
                            <div className="text-xs text-[#A7A7A7]">{getRoleLabel(user.role)} {!isRts ? `• ${getSchoolName(user.school_id)}` : ""}</div>
                          </div>
                          <div className="flex items-center justify-between p-3 rounded-xl border border-[#282828]">
                            <span className="text-xs font-semibold text-white">İşıqlı / Qaranlıq rejim</span>
                            <button
                              type="button"
                              onClick={toggleTheme}
                              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${lightMode ? "bg-[#1E82FF]" : "bg-[#334155]"}`}
                            >
                              <span className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${lightMode ? "translate-x-[22px]" : "translate-x-[4px]"}`} />
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => { isRts ? exportRtsSummaryExcel() : exportArchiveExcel(); setHeaderInfoModal(null); }}
                            className="gd-btn gd-btn-secondary w-full justify-center text-xs"
                          >
                            <Icon name="fileText" size={14} />
                            <span>Excel Hesabat Yüklə</span>
                          </button>
                          {installPrompt && (
                            <button
                              type="button"
                              onClick={() => { handleInstallApp(); setHeaderInfoModal(null); }}
                              className="gd-btn gd-btn-primary w-full justify-center text-xs"
                            >
                              <Icon name="download" size={14} />
                              <span>Tətbiqi Cihaza Yüklə (PWA)</span>
                            </button>
                          )}
                        </div>
                      )}

                      {headerInfoModal === "security" && (
                        <div className="space-y-3 text-xs text-[#A7A7A7] leading-relaxed">
                          <div className="p-3 rounded-xl border border-[#282828] bg-[#181818]/60 flex items-center justify-between">
                            <span className="font-semibold text-white">Bağlantı rejimi</span>
                            <span className="px-2.5 py-0.5 rounded-full bg-[#1DB954]/15 text-[#1DB954] font-bold">
                              {user.mode === "cloud" ? "Bulud (Şifrəli HTTPS)" : "Lokal Sessiya"}
                            </span>
                          </div>
                          <div className="p-3 rounded-xl border border-[#282828] bg-[#181818]/60 flex items-center justify-between">
                            <span className="font-semibold text-white">Məlumat izolyasiyası (RLS)</span>
                            <span className="px-2.5 py-0.5 rounded-full bg-[#1E82FF]/15 text-[#1E82FF] font-bold">Aktiv</span>
                          </div>
                          <p>
                            Hər bir məktəb rəhbəri yalnız öz məktəbinə aid müəllim siyahısını və dərs dinləmə məlumatlarını görə bilir. Məlumatlar qorunan bazada saxlanılır.
                          </p>
                        </div>
                      )}

                      {headerInfoModal === "about" && (
                        <div className="space-y-3 text-xs text-[#A7A7A7] leading-relaxed text-center">
                          <img src="/logo.png" alt="Babək RTŞ" className="h-14 w-auto mx-auto object-contain" />
                          <div className="text-sm font-bold text-white">Babək RTŞ • ARTİ Monitoring Sistemi</div>
                          <p>Ümumtəhsil məktəblərində dərs dinləmələrinin 11 ARTİ meyarı üzrə rəqəmsal qiymətləndirilməsi və analitik hesabat platforması.</p>
                          <div className="pt-2 border-t border-[#282828] space-y-0.5">
                            <div className="font-semibold text-white">Layihənin müəllifi və dizayneri</div>
                            <div className="text-white font-bold">Rüstəmli Rəşad Kirman oğlu</div>
                            <div className="text-[11px] opacity-80">İdeya müəllifi · Tərtibatçı · Saytın dizayneri · © 2026</div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                <main className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-6">
                  {/* DASHBOARD */}
                  {((tab === "center" && isRts) || (tab === "overview" && !isRts)) && renderDashboard()}

                  {/* =========================================================
                      TAB: YENİ ARTİ DƏRS MÜŞAHİDƏSİ FORMASI
                     ========================================================= */}
                  {tab === "new" && (
                    <form onSubmit={handleSave} className="space-y-4">
                      {/* Compact Header: Title + Müəllimin adı + Tarix + 1..11 pills */}
                      <div className={`gd-card p-3.5 sm:p-4 flex flex-wrap xl:flex-nowrap items-center justify-between gap-3.5 relative ${teacherPickerOpen ? "z-40" : "z-30"}`}>
                        <div className="flex items-center gap-3 shrink-0">
                          <ScoreRing score={totalScore} max={100} size={46} />
                          <div>
                            <h1 className="text-base sm:text-lg font-bold text-white leading-tight">
                              {editingId ? "Müşahidənin Redaktəsi" : "Yeni Dərs Dinləmə"}
                            </h1>
                            <div className="text-xs text-[#A7A7A7] mt-0.5">
                              Tamamlandı: <span className="gd-mono text-[#1DB954] font-bold">{completedCriteriaCount}/11</span> meyar
                            </div>
                          </div>
                        </div>

                        {/* Middle: Müəllimin adı, soyadı (Smart Picker) + Excel Düyməsi + Tarix */}
                        <div className="flex flex-wrap sm:flex-nowrap items-end gap-2 w-full xl:w-auto xl:flex-1 min-w-0 max-w-2xl">
                          <div className="w-full sm:flex-1 sm:min-w-[190px] relative">
                            <label className="text-[11px] font-bold text-[#A7A7A7] block mb-1">Müəllimin adı, soyadı *</label>
                            <div className="relative z-40">
                              <input
                                type="text"
                                required
                                autoComplete="off"
                                placeholder={mySchoolTeachers.length ? "Müəllim seçin və ya axtarın..." : "Müəllimin adını daxil edin"}
                                value={teacherName}
                                onFocus={() => setTeacherPickerOpen(true)}
                                onClick={() => setTeacherPickerOpen(true)}
                                onChange={(e) => { setTeacherName(e.target.value); setTeacherPickerOpen(true); }}
                                className="gd-input !h-9 !pr-8"
                              />
                              <button
                                type="button"
                                onMouseDown={(e) => e.preventDefault()}
                                onClick={() => setTeacherPickerOpen((v) => !v)}
                                className="absolute right-2 top-1/2 -translate-y-1/2 text-[#A7A7A7] hover:text-white p-1"
                                title="Müəllim siyahısını aç"
                              >
                                <Icon name="chevronDown" size={14} className={teacherPickerOpen ? "rotate-180 transition" : "transition"} />
                              </button>
                            </div>

                            {teacherPickerOpen && (
                              <>
                                <div className="fixed inset-0 z-30" onMouseDown={() => setTeacherPickerOpen(false)} />
                                <div className="m3-menu absolute left-0 right-0 mt-1.5 z-50 !p-0 overflow-hidden flex flex-col">
                                  <div className="m3-menu-header shrink-0">
                                    <span className="truncate">Məktəbin müəllimləri ({pickerTeachers.length}) • {subject}</span>
                                    <button type="button" onClick={() => setTeacherPickerOpen(false)} className="opacity-75 hover:opacity-100 px-1 font-bold">✕</button>
                                  </div>
                                  <div className="max-h-80 overflow-y-auto p-2 space-y-1">
                                    {pickerTeachers.length === 0 ? (
                                      <div className="p-3 text-center space-y-2">
                                        <div className="text-sm text-[#A7A7A7]">
                                          {mySchoolTeachers.length === 0
                                            ? "Hələ müəllim siyahısı yüklənməyib."
                                            : "Axtarışa uyğun müəllim tapılmadı."}
                                        </div>
                                        {!isRts && mySchoolTeachers.length === 0 && (
                                          <button
                                            type="button"
                                            onMouseDown={(e) => { e.preventDefault(); setTeacherPickerOpen(false); setTeachersModalOpen(true); }}
                                            className="gd-btn-primary !h-8 !px-4 !text-xs mx-auto"
                                          >
                                            <Icon name="upload" size={13} />
                                            <span>Excel-dən Müəllim Yüklə</span>
                                          </button>
                                        )}
                                      </div>
                                    ) : (
                                      pickerTeachers.map((t) => {
                                        const isMatch = matchesSubjectSpecialty(t.specialty, subject);
                                        const isPicked = teacherName.trim().toLowerCase() === (t.full_name || "").trim().toLowerCase();
                                        return (
                                          <button
                                            key={t.id}
                                            type="button"
                                            onMouseDown={(e) => {
                                              e.preventDefault();
                                              setTeacherName(t.full_name);
                                              setTeacherPickerOpen(false);
                                            }}
                                            className={`m3-menu-item !py-2 !px-3 ${isPicked ? "m3-menu-item-active" : ""}`}
                                          >
                                            <div className="min-w-0 text-left">
                                              <div className="text-[13.5px] leading-snug txt-teacher truncate">{t.full_name}</div>
                                              {t.specialty && (
                                                <div className={`text-[11.5px] truncate mt-0.5 ${isMatch ? "txt-subject" : "text-[#A7A7A7]"}`}>
                                                  {t.specialty}{isMatch ? " • Uyğun fənn" : ""}
                                                </div>
                                              )}
                                            </div>
                                            {isPicked && <Icon name="check" size={16} />}
                                          </button>
                                        );
                                      })
                                    )}
                                  </div>
                                </div>
                              </>
                            )}
                          </div>
                          <div className="flex-1 sm:flex-none sm:w-36 shrink-0">
                            <label className="text-[11px] font-bold text-[#A7A7A7] block mb-1">Tarix</label>
                            <input
                              type="date"
                              value={lessonDate}
                              onChange={(e) => setLessonDate(e.target.value)}
                              className="gd-input gd-mono !h-9"
                            />
                          </div>
                          {!isRts && (
                            <button
                              type="button"
                              onClick={() => setTeachersModalOpen(true)}
                              className="gd-btn-secondary !h-9 !px-3.5 !text-xs font-bold shrink-0"
                              title="Excel faylından müəllim siyahısı yüklə"
                            >
                              <Icon name="upload" size={14} className="text-[#1DB954]" />
                              <span>Excel ({mySchoolTeachers.length})</span>
                            </button>
                          )}
                        </div>

                        <div className="flex gap-1 flex-wrap shrink-0">
                          {ARTI_CRITERIA.map((c) => {
                            const sc = rubricScores[c.id]?.score || 0;
                            return (
                              <a
                                key={c.id}
                                href={`#crit-${c.id}`}
                                className={`w-7 h-7 rounded-full gd-mono text-[11px] font-bold flex items-center justify-center transition ${sc > 0 ? "bg-[#1DB954] text-white" : "bg-[#282828] text-[#A7A7A7] hover:text-white"
                                  }`}
                              >
                                {c.id}
                              </a>
                            );
                          })}
                        </div>
                      </div>

                      {/* Single-Row Compact Lesson Info: Sinif + Fənn + Mövzu + Dərs saatı */}
                      <div className={`gd-card p-3.5 sm:p-4 grid grid-cols-12 gap-3 items-end relative ${(gradeMenuOpen || topicMenuOpen || subjectMenuOpen || hourMenuOpen) ? "z-40" : "z-20"}`}>
                        <div className="col-span-6 sm:col-span-3 lg:col-span-2 relative">
                          <label className="text-xs font-bold text-white block mb-1.5">
                            Sinif {currentSchoolObj?.type === "umumi_orta" ? "(1–9)" : "(1–11)"}
                          </label>
                          <div className="relative z-40">
                            <button
                              type="button"
                              onClick={() => {
                                setGradeMenuOpen((prev) => {
                                  const next = !prev;
                                  if (next) setHoveredGradeNum(gradeLevel);
                                  return next;
                                });
                              }}
                              className={`gd-input gd-mono flex items-center justify-between text-left font-bold cursor-pointer ${gradeMenuOpen ? "!border-[#1DB954] ring-1 ring-[#1DB954]/40" : ""
                                }`}
                            >
                              <span>{grade}</span>
                              <Icon name="chevronDown" size={15} className={`text-[#A7A7A7] transition ${gradeMenuOpen ? "rotate-180 text-[#4ADE80]" : ""}`} />
                            </button>
                          </div>

                          {gradeMenuOpen && (() => {
                            const maxG = currentSchoolObj?.maxGrade || 11;
                            const gradeNums = Array.from({ length: maxG }, (_, i) => i + 1);
                            const formatGradeGroup = (n) => {
                              const suf = { 1: "ci", 2: "ci", 3: "cü", 4: "cü", 5: "ci", 6: "cı", 7: "ci", 8: "ci", 9: "cu", 10: "cu", 11: "ci" };
                              return `${n}-${suf[n] || "ci"} sinif`;
                            };
                            const activeNum = hoveredGradeNum || gradeLevel;
                            return (
                              <>
                                <div className="fixed inset-0 z-30" onMouseDown={() => setGradeMenuOpen(false)} />
                                <div className="m3-menu absolute left-0 right-0 mt-1.5 z-50 !p-1.5 grid grid-cols-12 gap-1">
                                  {/* Level 1: 1–11 sinif */}
                                  <div className="col-span-7 max-h-64 overflow-y-auto space-y-0.5 pr-0.5">
                                    {gradeNums.map((num) => {
                                      const isCurrent = gradeLevel === num;
                                      const isHovered = activeNum === num;
                                      return (
                                        <button
                                          key={num}
                                          type="button"
                                          onMouseEnter={() => setHoveredGradeNum(num)}
                                          onClick={() => setHoveredGradeNum(num)}
                                          className={`m3-menu-item !py-1.5 !px-2 !text-[11px] !gap-1 ${isHovered
                                              ? "m3-menu-item-active"
                                              : isCurrent
                                                ? "text-[#4ADE80] font-bold"
                                                : ""
                                            }`}
                                        >
                                          <span className="truncate">{formatGradeGroup(num)}</span>
                                          <span className="text-[10px] opacity-60 shrink-0">›</span>
                                        </button>
                                      );
                                    })}
                                  </div>

                                  {/* Level 2: A, B, C, D submenu */}
                                  <div className="col-span-5 border-l border-[#282828] pl-1 space-y-0.5">
                                    {["A", "B", "C", "D"].map((sec) => {
                                      const val = `${activeNum}${sec}`;
                                      const selected = grade === val;
                                      return (
                                        <button
                                          key={val}
                                          type="button"
                                          onClick={() => {
                                            setGrade(val);
                                            setGradeMenuOpen(false);
                                          }}
                                          className={`m3-menu-item !py-1.5 !px-2 !text-[11px] !gap-1 gd-mono justify-center ${selected ? "m3-menu-item-active" : ""
                                            }`}
                                        >
                                          <span className="font-bold">{val}</span>
                                          {selected && <Icon name="check" size={12} />}
                                        </button>
                                      );
                                    })}
                                  </div>
                                </div>
                              </>
                            );
                          })()}
                        </div>
                        <div className="col-span-6 sm:col-span-3 lg:col-span-3">
                          <label className="text-xs font-bold text-white block mb-1.5">Fənn ({gradeSubjects.length})</label>
                          <GlassSelect
                            value={subject}
                            onChange={(val) => { setSubject(val); setTopic(""); }}
                            headerTitle={`Bütün fənlər (${gradeSubjects.length})`}
                            options={gradeSubjects}
                            optionTextClass="!text-[13.5px] !py-2 txt-subject"
                            onOpenChange={setSubjectMenuOpen}
                          />
                        </div>
                        <div className="col-span-12 sm:col-span-6 lg:col-span-5 relative">
                          <div className="flex items-center justify-between mb-1.5">
                            <label className="text-xs font-bold text-white">Dərsin mövzusu *</label>
                            <span className="gd-mono text-[11px] text-[#4ADE80] font-semibold">
                              {subjectHours ? `${subjectHours.weekly} saat/həftə • ` : ""}{suggestedTopics.length} dərs
                            </span>
                          </div>
                          <div className="relative z-40">
                            <input
                              type="text"
                              required
                              autoComplete="off"
                              placeholder="Mövzu seçin və ya axtarın..."
                              value={topic}
                              onFocus={() => setTopicMenuOpen(true)}
                              onClick={() => setTopicMenuOpen(true)}
                              onChange={(e) => { setTopic(e.target.value); setTopicMenuOpen(true); }}
                              className="gd-input !pr-9"
                            />
                            <button
                              type="button"
                              onMouseDown={(e) => e.preventDefault()}
                              onClick={() => setTopicMenuOpen((v) => !v)}
                              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#A7A7A7] hover:text-white p-1"
                              title="Mövzuları göstər"
                            >
                              <Icon name="chevronDown" size={15} className={topicMenuOpen ? "rotate-180 transition" : "transition"} />
                            </button>
                          </div>
                          {topicMenuOpen && suggestedTopics.length > 0 && (
                            <>
                              <div className="fixed inset-0 z-30" onMouseDown={() => setTopicMenuOpen(false)} />
                              <div className="m3-menu absolute left-0 right-0 mt-1.5 z-50 !p-0 overflow-hidden flex flex-col">
                                <div className="m3-menu-header shrink-0">
                                  <span className="truncate">{gradeLevel}-ci sinif • {subject} ({suggestedTopics.length})</span>
                                  <button type="button" onClick={() => setTopicMenuOpen(false)} className="opacity-75 hover:opacity-100 px-1 font-bold">✕</button>
                                </div>
                                <div className="max-h-64 overflow-y-auto p-1.5 space-y-0.5">
                                  {filteredTopics.map((t, idx) => (
                                    <button
                                      key={idx}
                                      type="button"
                                      onMouseDown={(e) => { e.preventDefault(); setTopic(t); setTopicMenuOpen(false); }}
                                      className={`m3-menu-item !py-2 !text-xs ${topic === t ? "m3-menu-item-active" : ""}`}
                                    >
                                      <span className="leading-snug txt-topic">{idx + 1}. {t}</span>
                                      {topic === t && <Icon name="check" size={14} />}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            </>
                          )}
                        </div>
                        <div className="col-span-12 sm:col-span-6 lg:col-span-2">
                          <label className="text-xs font-bold text-white block mb-1.5">Dərs saatı</label>
                          <GlassSelect
                            value={lessonHour}
                            onChange={(val) => setLessonHour(val)}
                            headerTitle="Dərs saatı"
                            options={LESSON_HOURS}
                            onOpenChange={setHourMenuOpen}
                          />
                        </div>
                      </div>

                      {/* Previous Teacher Observation Callout */}
                      {previousTeacherObs && (
                        <div className="gd-card p-4 space-y-1.5">
                          <div className="flex items-center justify-between gap-2 text-xs font-bold text-white">
                            <span className="flex items-center gap-2">
                              <span className="w-2 h-2 rounded-full bg-[#1DB954] shrink-0" />
                              <span>Əvvəlki müşahidə xatırlatması — {previousTeacherObs.teacher_name}</span>
                            </span>
                            <span className="gd-mono px-2.5 py-0.5 rounded-full bg-[#1DB954]/12 text-[#1DB954] text-[11px]">
                              {previousTeacherObs.lesson_date} • {previousTeacherObs.total_score}/100
                            </span>
                          </div>
                          <div className="text-xs text-[#B3B3B3]">
                            <b className="text-white">Növbəti diqqət nöqtəsi:</b> {previousTeacherObs.next_focus || "Qeyd edilməyib"}
                          </div>
                        </div>
                      )}

                      {/* 11 ARTI Criteria Cards */}
                      <div className="space-y-4">
                        {ARTI_CRITERIA.map((c) => {
                          const current = rubricScores[c.id] || { score: 0, note: "" };
                          return (
                            <div id={`crit-${c.id}`} key={c.id} className="gd-card p-4 space-y-3 scroll-mt-20">
                              <div className="flex items-start justify-between gap-3">
                                <div>
                                  <h3 className="text-[15.5px] sm:text-[17.5px] font-bold text-white">{c.title}</h3>
                                  <p className="text-[13.5px] text-[#A7A7A7] mt-0.5 leading-relaxed">{c.lookFor}</p>
                                </div>
                                <span className={`gd-mono px-2.5 py-0.5 rounded-full text-[13.5px] font-bold shrink-0 ${current.score >= 3 ? "bg-[#1DB954] text-white" : current.score > 0 ? "bg-[#F59B23] text-black" : "bg-[#282828] text-[#A7A7A7]"
                                  }`}>
                                  {current.score} / 4
                                </span>
                              </div>

                              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                                {c.levels.map((desc, idx) => {
                                  const val = idx + 1;
                                  const active = current.score === val;
                                  return (
                                    <button
                                      type="button"
                                      key={val}
                                      onClick={() => setRubricScores((prev) => ({ ...prev, [c.id]: { ...prev[c.id], score: val } }))}
                                      className={`p-3.5 text-left text-[13.5px] leading-relaxed criteria-level-btn ${active ? "criteria-level-btn-active" : ""
                                        }`}
                                    >
                                      <div className="flex items-center gap-2 mb-1">
                                        <span className={`w-5 h-5 rounded-full gd-mono text-[12px] font-bold flex items-center justify-center ${active ? "bg-[#1DB954] text-white" : "bg-[#282828] text-white"
                                          }`}>
                                          {val}
                                        </span>
                                        <span className={`font-bold ${active ? "text-[#1DB954]" : "text-white"}`}>Səviyyə {val}</span>
                                      </div>
                                      <div>{desc}</div>
                                    </button>
                                  );
                                })}
                              </div>

                              <div className="space-y-2">
                                <div className="flex flex-wrap sm:flex-nowrap gap-2.5 items-center">
                                  <button
                                    type="button"
                                    onClick={() => setActiveNoteCritId(activeNoteCritId === c.id ? null : c.id)}
                                    className={`gd-chip !text-[13.5px] font-bold flex items-center gap-1.5 shrink-0 !py-2 ${activeNoteCritId === c.id ? "gd-chip-active" : ""}`}
                                  >
                                    <Icon name="fileText" size={14} />
                                    <span>Müşahidə qeydi</span>
                                    <Icon name="chevronDown" size={13} />
                                  </button>
                                  <input
                                    type="text"
                                    placeholder="Müşahidə qeydi / Konkret nümunə..."
                                    value={current.note || ""}
                                    onChange={(e) => setRubricScores((prev) => ({ ...prev, [c.id]: { ...prev[c.id], note: e.target.value } }))}
                                    className="gd-input !text-[15.5px] flex-1 min-w-[180px]"
                                  />
                                </div>

                                {activeNoteCritId === c.id && (
                                  <div className="p-4 rounded-[8px] bg-[#282828] space-y-2.5">
                                    <div className="flex items-center justify-between text-[13.5px] text-[#A7A7A7] pb-1.5 border-b border-[#333333]">
                                      <span>Kurikulum əsaslı hazır müşahidə qeydləri:</span>
                                      <button type="button" onClick={() => setActiveNoteCritId(null)} className="text-white font-bold">Bağla ✕</button>
                                    </div>
                                    <div className="max-h-44 overflow-y-auto space-y-1.5 pr-1">
                                      {(OBSERVATION_NOTE_TEMPLATES[c.id] || []).map((tpl, i) => {
                                        const picked = (current.note || "").includes(tpl);
                                        return (
                                          <button
                                            key={i}
                                            type="button"
                                            onClick={() => {
                                              setRubricScores((prev) => {
                                                const cur = prev[c.id]?.note || "";
                                                const nextText = cur.includes(tpl)
                                                  ? cur.replace(tpl, "").replace(/\s{2,}/g, " ").trim()
                                                  : cur ? `${cur} ${tpl}` : tpl;
                                                return { ...prev, [c.id]: { ...prev[c.id], note: nextText } };
                                              });
                                            }}
                                            className={`w-full p-2.5 rounded-[4px] text-left text-[13.5px] leading-relaxed flex items-start gap-2.5 transition ${picked ? "bg-[#333333] text-white font-medium" : "bg-[#181818] text-[#B3B3B3] hover:text-white"
                                              }`}
                                          >
                                            <span className={`gd-check mt-0.5 ${picked ? "gd-check-on" : ""}`}>
                                              {picked ? "✓" : ""}
                                            </span>
                                            <span>{tpl}</span>
                                          </button>
                                        );
                                      })}
                                    </div>
                                    <div className="flex justify-end pt-1">
                                      <button type="button" onClick={() => setActiveNoteCritId(null)} className="gd-btn-primary !h-8 !px-5 !text-xs">
                                        TƏSDİQLƏ
                                      </button>
                                    </div>
                                  </div>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* Yekun Qeydlər + Kurikulum Rəyləri */}
                      <div className="gd-card p-4 sm:p-5 space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#282828]">
                          <div>
                            <h2 className="text-[22px] font-bold text-white">Müşahidənin yekun qeydləri</h2>
                            <p className="text-xs text-[#A7A7A7] mt-1">
                              Müəllim: <b className="text-white">{teacherName || "Qeyd edilməyib"}</b> • Ümumi bal: <b className="gd-mono text-[#1DB954]">{totalScore} / 100</b>
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              const next = { ...rubricScores };
                              const autoStrengths = [];
                              const autoImprovements = [];
                              ARTI_CRITERIA.forEach((c) => {
                                const item = next[c.id] || { score: 0, note: "", summaryRemark: "", approved: false };
                                if (item.score > 0) {
                                  const pool = item.score >= 3 ? CURRICULUM_REMARKS[c.id].high : CURRICULUM_REMARKS[c.id].low;
                                  const chosen = item.summaryRemark?.trim() || pool[0];
                                  next[c.id] = { ...item, summaryRemark: chosen, approved: true };
                                  if (item.score >= 3) autoStrengths.push(`${c.id}. ${chosen}`);
                                  else autoImprovements.push(`${c.id}. ${chosen}`);
                                }
                              });
                              setRubricScores(next);
                              if (!strengths.trim() && autoStrengths.length) setStrengths(autoStrengths.slice(0, 3).join(" "));
                              if (!improvements.trim() && autoImprovements.length) setImprovements(autoImprovements.slice(0, 3).join(" "));
                              showToast("Bütün qiymətləndirilmiş meyarlar üzrə kurikulum rəyləri təsdiqləndi!");
                            }}
                            className="gd-btn-secondary !h-9 !px-5 !text-xs font-bold uppercase tracking-wider"
                          >
                            HAMISINI AVTOMATİK SEÇ VƏ OK ET
                          </button>
                        </div>

                        <div className="space-y-3">
                          {ARTI_CRITERIA.map((c) => {
                            const item = rubricScores[c.id] || { score: 0, note: "", summaryRemark: "", approved: false };
                            const sc = item.score || 0;
                            const isHigh = sc >= 3;
                            const suggestions = sc > 0 ? (isHigh ? CURRICULUM_REMARKS[c.id].high : CURRICULUM_REMARKS[c.id].low) : [];
                            const isOpen = activeRemarkCritId === c.id;

                            return (
                              <div
                                key={c.id}
                                className={`p-4 criteria-level-btn ${item.approved ? "criteria-level-btn-active" : ""
                                  }`}
                              >
                                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                                  <div className="text-[15.5px] font-bold text-white">{c.title}</div>
                                  <div className="flex items-center gap-2">
                                    {sc > 0 ? (
                                      <>
                                        <span className={`gd-mono px-2.5 py-0.5 rounded-full text-[13.5px] font-bold ${isHigh ? "bg-[#1DB954] text-white" : "bg-[#F59B23] text-black"}`}>
                                          {sc}/4
                                        </span>
                                        <span className="text-[13.5px] text-[#A7A7A7]">
                                          {isHigh ? "Güclü tərəf" : "İnkişaf istiqaməti"}
                                        </span>
                                      </>
                                    ) : (
                                      <span className="text-[13.5px] text-[#535353]">Bal seçilməyib</span>
                                    )}
                                  </div>
                                </div>

                                {sc === 0 ? (
                                  <div className="text-[13.5px] text-[#535353]">Yuxarıdakı meyardan bal seçdikdə kurikulum rəyləri aktiv olacaq.</div>
                                ) : (
                                  <div className="space-y-2.5">
                                    <div className="flex flex-wrap sm:flex-nowrap gap-2 items-center">
                                      <button
                                        type="button"
                                        onClick={() => setActiveRemarkCritId(isOpen ? null : c.id)}
                                        className={`gd-chip !text-[13.5px] font-bold shrink-0 !py-2 flex items-center gap-1.5 ${isOpen ? "gd-chip-active" : ""}`}
                                      >
                                        <span>Rəy seç</span>
                                        <Icon name="chevronDown" size={13} />
                                      </button>
                                      <input
                                        type="text"
                                        onFocus={() => setActiveRemarkCritId(c.id)}
                                        onClick={() => setActiveRemarkCritId(c.id)}
                                        placeholder="Rəy seçin və ya öz qeydinizi yazın..."
                                        value={item.summaryRemark || ""}
                                        onChange={(e) =>
                                          setRubricScores((prev) => ({
                                            ...prev,
                                            [c.id]: { ...prev[c.id], summaryRemark: e.target.value, approved: false }
                                          }))
                                        }
                                        className="gd-input !text-[15.5px] flex-1 min-w-[160px]"
                                      />
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setRubricScores((prev) => {
                                            const cur = prev[c.id] || {};
                                            const textToUse = cur.summaryRemark?.trim() || suggestions[0] || "";
                                            return { ...prev, [c.id]: { ...cur, summaryRemark: textToUse, approved: true } };
                                          });
                                          if (isOpen) setActiveRemarkCritId(null);
                                        }}
                                        className={item.approved ? "gd-btn-primary !h-10 !px-5 !text-xs" : "gd-btn-secondary !h-10 !px-5 !text-xs font-bold"}
                                      >
                                        {item.approved ? "✓ OK" : "OK"}
                                      </button>
                                    </div>

                                    {isOpen && (
                                      <div className="p-4 rounded-[8px] bg-[#282828] space-y-2">
                                        <div className="flex items-center justify-between text-[13.5px] text-[#A7A7A7] pb-1.5 border-b border-[#333333]">
                                          <span>Uyğun kurikulum rəyləri:</span>
                                          <button type="button" onClick={() => setActiveRemarkCritId(null)} className="text-white font-bold">Bağla ✕</button>
                                        </div>
                                        <div className="max-h-44 overflow-y-auto space-y-1.5 pr-1">
                                          {suggestions.map((text, idx) => {
                                            const selected = (item.summaryRemark || "").includes(text);
                                            return (
                                              <button
                                                key={idx}
                                                type="button"
                                                onClick={() => {
                                                  setRubricScores((prev) => {
                                                    const cur = prev[c.id]?.summaryRemark || "";
                                                    const updatedText = cur.includes(text)
                                                      ? cur.replace(text, "").replace(/\s{2,}/g, " ").trim()
                                                      : cur ? `${cur} ${text}` : text;
                                                    return { ...prev, [c.id]: { ...prev[c.id], summaryRemark: updatedText, approved: false } };
                                                  });
                                                }}
                                                className={`w-full p-2.5 rounded-[4px] text-left text-[13.5px] leading-relaxed flex items-start gap-2.5 transition ${selected ? "bg-[#333333] text-white font-medium" : "bg-[#181818] text-[#B3B3B3] hover:text-white"
                                                  }`}
                                              >
                                                <span className={`gd-check mt-0.5 ${selected ? "gd-check-on" : ""}`}>
                                                  {selected ? "✓" : ""}
                                                </span>
                                                <span>{text}</span>
                                              </button>
                                            );
                                          })}
                                        </div>
                                        <div className="flex justify-end pt-1">
                                          <button
                                            type="button"
                                            onClick={() => {
                                              setRubricScores((prev) => {
                                                const cur = prev[c.id] || {};
                                                const textToUse = cur.summaryRemark?.trim() || suggestions[0] || "";
                                                return { ...prev, [c.id]: { ...cur, summaryRemark: textToUse, approved: true } };
                                              });
                                              setActiveRemarkCritId(null);
                                            }}
                                            className="gd-btn-primary !h-8 !px-5 !text-xs"
                                          >
                                            TƏSDİQLƏ
                                          </button>
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>

                        <div className="pt-4 border-t border-[#282828] space-y-4">
                          {[
                            {
                              key: "strengths",
                              label: "Ümumi güclü tərəflər",
                              placeholder: "Dərsin əsas müsbət tərəfləri...",
                              value: strengths,
                              setter: setStrengths
                            },
                            {
                              key: "improvements",
                              label: "İnkişaf etdirilməsi tövsiyə olunan istiqamətlər",
                              placeholder: "Metodiki tövsiyələr...",
                              value: improvements,
                              setter: setImprovements
                            },
                            {
                              key: "nextFocus",
                              label: "Növbəti müşahidə üçün əsas diqqət nöqtəsi",
                              placeholder: "Növbəti dəfə nəyə fokuslanılacaq...",
                              value: nextFocus,
                              setter: setNextFocus
                            }
                          ].map((sec) => {
                            const isOpen = activeFinalPicker === sec.key;
                            const list = FINAL_SECTION_TEMPLATES[sec.key] || [];
                            return (
                              <div key={sec.key} className="space-y-2">
                                <div className="flex items-center justify-between gap-2">
                                  <label className="text-[13.5px] font-bold text-white">{sec.label}</label>
                                  <button
                                    type="button"
                                    onClick={() => setActiveFinalPicker(isOpen ? null : sec.key)}
                                    className={`gd-chip !text-[13.5px] font-bold flex items-center gap-1.5 ${isOpen ? "gd-chip-active" : ""}`}
                                  >
                                    <span>Hazır cavab seç (5)</span>
                                    <Icon name="chevronDown" size={12} />
                                  </button>
                                </div>
                                <textarea
                                  rows="2"
                                  value={sec.value}
                                  onFocus={() => setActiveFinalPicker(sec.key)}
                                  onChange={(e) => sec.setter(e.target.value)}
                                  className="gd-input !h-auto !text-[15.5px] py-2.5"
                                  placeholder={sec.placeholder}
                                />
                                {isOpen && (
                                  <div className="p-4 rounded-[8px] bg-[#282828] space-y-2">
                                    <div className="flex items-center justify-between text-[13.5px] text-[#A7A7A7] pb-1.5 border-b border-[#333333]">
                                      <span>Kurikulum əsaslı 5 hazır cavab:</span>
                                      <button type="button" onClick={() => setActiveFinalPicker(null)} className="text-white font-bold">Bağla ✕</button>
                                    </div>
                                    <div className="max-h-48 overflow-y-auto space-y-1.5 pr-1">
                                      {list.map((tpl, idx) => {
                                        const picked = (sec.value || "").includes(tpl);
                                        return (
                                          <button
                                            key={idx}
                                            type="button"
                                            onClick={() => {
                                              const cur = sec.value || "";
                                              const nextText = cur.includes(tpl)
                                                ? cur.replace(tpl, "").replace(/\s{2,}/g, " ").trim()
                                                : cur ? `${cur} ${tpl}` : tpl;
                                              sec.setter(nextText);
                                            }}
                                            className={`w-full p-2.5 rounded-[4px] text-left text-[13.5px] leading-relaxed flex items-start gap-2.5 transition ${picked ? "bg-[#333333] text-white font-medium" : "bg-[#181818] text-[#B3B3B3] hover:text-white"
                                              }`}
                                          >
                                            <span className={`gd-check mt-0.5 ${picked ? "gd-check-on" : ""}`}>
                                              {picked ? "✓" : ""}
                                            </span>
                                            <span>{tpl}</span>
                                          </button>
                                        );
                                      })}
                                    </div>
                                    <div className="flex justify-end pt-1">
                                      <button type="button" onClick={() => setActiveFinalPicker(null)} className="gd-btn-primary !h-8 !px-5 !text-xs">
                                        TƏSDİQLƏ
                                      </button>
                                    </div>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>

                        <div className="pt-2 flex justify-end">
                          <button type="submit" disabled={saving} className="gd-btn-primary !h-10 !px-8">
                            {saving ? "YADDA SAXLANILIR..." : editingId ? "DƏYİŞİKLİKLƏRİ YADDA SAXLA" : "MÜŞAHİDƏNİ YADDA SAXLA"}
                          </button>
                        </div>
                      </div>
                    </form>
                  )}

                  {/* =========================================================
                      TAB: DİNLƏMƏ ARXİVİ (56px Track-Style Rows)
                     ========================================================= */}
                  {tab === "list" && (
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <div className="gd-overline text-[#A7A7A7]">Müşahidə Kitabxanası</div>
                          <h1 className="text-xl sm:text-2xl font-bold tracking-[-0.02em] text-white mt-0.5">
                            Dinləmə Arxivi
                          </h1>
                        </div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          {isRts && (
                            <button
                              type="button"
                              onClick={() => { setAdminSchoolSearch(""); setAdminSchoolModalOpen(true); }}
                              className="gd-btn-secondary !h-10 !px-4 !text-xs font-bold w-full sm:w-auto max-w-[280px]"
                              title="Bütün məktəblər siyahısından seç"
                            >
                              <Icon name="building" size={14} />
                              <span className="truncate">
                                {selectedSchoolFilter === "all"
                                  ? `Bütün məktəblər (${SCHOOLS.length})`
                                  : getSchoolName(selectedSchoolFilter)}
                              </span>
                              <Icon name="chevronDown" size={14} />
                            </button>
                          )}
                          <button type="button" onClick={exportArchiveExcel} className="gd-btn-primary">
                            EXCEL İXRAC
                          </button>
                        </div>
                      </div>

                      {/* Month Filter Chips */}
                      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                        <button
                          type="button"
                          onClick={() => setMonthFilter("all")}
                          className={`gd-chip whitespace-nowrap ${monthFilter === "all" ? "gd-chip-active" : ""}`}
                        >
                          Bütün tarixlər
                        </button>
                        {availableMonths.map((m) => (
                          <button
                            key={m}
                            type="button"
                            onClick={() => setMonthFilter(m)}
                            className={`gd-chip whitespace-nowrap ${monthFilter === m ? "gd-chip-active" : ""}`}
                          >
                            {formatMonthLabel(m)}
                          </button>
                        ))}
                      </div>

                      {visibleObservations.length === 0 ? (
                        <div className="gd-card py-16 text-center text-[#A7A7A7] text-sm">
                          Seçilmiş filtr üzrə dərs dinləmə qeydi tapılmadı.
                        </div>
                      ) : (
                        <div className="gd-card p-4 sm:p-6 space-y-2">
                          <div className="hidden md:grid grid-cols-12 gap-3 px-4 pb-2 border-b border-[#282828] gd-overline text-[#A7A7A7]">
                            <div className="col-span-4">Müəllim / Məktəb</div>
                            <div className="col-span-3">Fənn • Mövzu</div>
                            <div className="col-span-2">Tarix</div>
                            <div className="col-span-1 text-center">Bal</div>
                            <div className="col-span-2 text-right">Əməliyyat</div>
                          </div>

                          <div className="space-y-1">
                            {visibleObservations.map((obs) => (
                              <div
                                key={obs.id}
                                className="gd-row group grid grid-cols-12 items-center gap-3"
                              >
                                <div
                                  onClick={() => setViewingObs(obs)}
                                  className="col-span-8 md:col-span-4 flex items-center gap-3.5 min-w-0 cursor-pointer"
                                >
                                  <div className="w-10 h-10 rounded-[4px] bg-[#282828] group-hover:bg-[#1DB954] text-white gd-mono text-xs font-bold flex items-center justify-center shrink-0 transition">
                                    {obs.grade}
                                  </div>
                                  <div className="min-w-0">
                                    <div className="text-sm font-bold text-white group-hover:text-[#1DB954] truncate transition">
                                      {obs.teacher_name}
                                    </div>
                                    <div className="text-xs text-[#A7A7A7] truncate">
                                      {isRts ? getSchoolName(obs.school_id) : `${obs.observer_name} • ${obs.lesson_hour}`}
                                    </div>
                                  </div>
                                </div>

                                <div onClick={() => setViewingObs(obs)} className="hidden md:block col-span-3 min-w-0 cursor-pointer">
                                  <div className="text-xs font-bold text-white truncate">{obs.subject}</div>
                                  <div className="text-xs text-[#A7A7A7] truncate">{obs.topic}</div>
                                </div>

                                <div className="hidden md:block col-span-2 gd-mono text-xs text-[#A7A7A7]">
                                  {obs.lesson_date}
                                </div>

                                <div className="col-span-4 md:col-span-1 text-right md:text-center">
                                  <span className={`gd-mono text-sm font-bold ${scoreTextColor(obs.total_score)}`}>
                                    {obs.total_score}/100
                                  </span>
                                </div>

                                <div className="col-span-12 md:col-span-2 flex items-center justify-end gap-1 pt-2 md:pt-0">
                                  <button
                                    onClick={() => setViewingObs(obs)}
                                    className="p-2 rounded-full text-[#B3B3B3] hover:text-white hover:bg-[#333333] transition"
                                    title="Bax"
                                  >
                                    <Icon name="eye" size={16} />
                                  </button>
                                  {!isRts && (
                                    <button
                                      onClick={() => startEdit(obs)}
                                      className="p-2 rounded-full text-[#B3B3B3] hover:text-white hover:bg-[#333333] transition"
                                      title="Redaktə"
                                    >
                                      <Icon name="edit" size={16} />
                                    </button>
                                  )}
                                  <button
                                    onClick={() => exportObsToWord(obs)}
                                    className="p-2 rounded-full text-[#B3B3B3] hover:text-white hover:bg-[#333333] transition"
                                    title="Word (.doc)"
                                  >
                                    <Icon name="fileText" size={16} />
                                  </button>
                                  <button
                                    onClick={() => triggerPrint(obs)}
                                    className="p-2 rounded-full text-[#B3B3B3] hover:text-[#1DB954] hover:bg-[#333333] transition"
                                    title="Rəsmi Çap / PDF"
                                  >
                                    <Icon name="printer" size={16} />
                                  </button>
                                  {!isRts && (
                                    <button
                                      onClick={() => handleDelete(obs)}
                                      className="p-2 rounded-full text-[#B3B3B3] hover:text-[#E22134] hover:bg-[#333333] transition"
                                      title="Sil"
                                    >
                                      <Icon name="trash" size={16} />
                                    </button>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </main>
                <SiteFooter />
              </div>
            </div>

            {/* LEVEL 3 ELEVATION DETAIL MODAL (#333333 / #282828, 8px radius, no border) */}
            {viewingObs && (
              <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
                <div className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-[8px] bg-[#282828] p-6 space-y-5 shadow-2xl">
                  <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#333333]">
                    <div className="flex items-center gap-4">
                      <ScoreRing score={viewingObs.total_score} max={100} size={58} />
                      <div>
                        <div className="gd-overline text-[#1DB954]">{getSchoolName(viewingObs.school_id)}</div>
                        <h3 className="text-xl font-bold text-white mt-0.5">{viewingObs.teacher_name} — {viewingObs.subject} ({viewingObs.grade})</h3>
                        <div className="text-xs text-[#A7A7A7] mt-0.5">
                          {viewingObs.topic} • <span className="gd-mono">{viewingObs.lesson_date}</span> ({viewingObs.lesson_hour})
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => setViewingObs(null)}
                      className="w-9 h-9 rounded-full bg-[#181818] hover:bg-[#333333] text-[#B3B3B3] hover:text-white flex items-center justify-center transition"
                    >
                      <Icon name="x" size={18} />
                    </button>
                  </div>

                  <div className="space-y-2">
                    {ARTI_CRITERIA.map((c) => {
                      const item = viewingObs.rubric_scores?.[c.id] || {};
                      const sc = item.score || 0;
                      return (
                        <div key={c.id} className="p-3.5 rounded-[8px] bg-[#181818] flex items-start justify-between gap-3 text-xs">
                          <div className="space-y-1">
                            <div className="font-bold text-white">{c.title}</div>
                            {item.summaryRemark && <div className="text-[#1DB954]">Rəy: {item.summaryRemark}</div>}
                            {item.note && <div className="text-[#A7A7A7]">Nümunə qeydi: {item.note}</div>}
                          </div>
                          <span className={`gd-mono px-2.5 py-1 rounded-full text-xs font-bold shrink-0 ${sc >= 3 ? "bg-[#1DB954] text-white" : sc > 0 ? "bg-[#F59B23] text-black" : "bg-[#282828] text-[#A7A7A7]"
                            }`}>
                            {sc}/4
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="p-4 rounded-[8px] bg-[#181818] space-y-2 text-[13.5px] leading-relaxed">
                    <div><b className="text-[#1DB954]">Güclü tərəflər:</b> <span className="text-white">{viewingObs.strengths || "—"}</span></div>
                    <div><b className="text-[#F59B23]">Tövsiyələr:</b> <span className="text-white">{viewingObs.improvements || "—"}</span></div>
                    <div><b className="text-[#B3B3B3]">Növbəti diqqət nöqtəsi:</b> <span className="text-white">{viewingObs.next_focus || "—"}</span></div>
                  </div>

                  <div className="flex flex-wrap justify-end gap-2.5 pt-2">
                    <button
                      onClick={() => exportObsToWord(viewingObs)}
                      className="gd-btn-secondary !h-9 !px-5 !text-xs font-bold uppercase tracking-wider"
                    >
                      WORD (.DOC)
                    </button>
                    <button
                      onClick={() => triggerPrint(viewingObs)}
                      className="gd-btn-primary !h-9 !px-6 !text-xs"
                    >
                      RƏSMİ ARTİ ÇAP / PDF
                    </button>
                    <button
                      onClick={() => setViewingObs(null)}
                      className="gd-btn-ghost !px-4 !text-xs font-bold uppercase"
                    >
                      BAĞLA
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* =========================================================
                ADMIN ALL-37-SCHOOLS GRID PICKER MODAL
               ========================================================= */}
            {isRts && adminSchoolModalOpen && (() => {
              const q = adminSchoolSearch.trim().toLowerCase();
              const matchedSchools = q
                ? SCHOOLS.filter((s) => s.name.toLowerCase().includes(q))
                : SCHOOLS;

              return (
                <div
                  className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-3 sm:p-5"
                  onClick={() => setAdminSchoolModalOpen(false)}
                >
                  <div
                    className="gd-card max-w-5xl w-full max-h-[90vh] flex flex-col p-4 sm:p-6 space-y-4"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#282828]">
                      <div>
                        <div className="gd-overline text-[#4ADE80]">Babək RTŞ • Admin Paneli</div>
                        <h2 className="text-lg sm:text-xl font-bold text-white mt-0.5 flex items-center gap-2">
                          <Icon name="building" size={19} className="text-[#1769AA]" />
                          <span>Məktəb seçimi ({SCHOOLS.length} məktəb)</span>
                        </h2>
                      </div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedSchoolFilter("all");
                            setSelectedTeacher(null);
                            setAdminSchoolModalOpen(false);
                          }}
                          className={`gd-chip !py-1.5 !px-3.5 !text-xs font-bold ${
                            selectedSchoolFilter === "all" ? "gd-chip-active" : ""
                          }`}
                        >
                          Bütün məktəblər ({SCHOOLS.length})
                        </button>
                        <button
                          type="button"
                          onClick={() => setAdminSchoolModalOpen(false)}
                          className="gd-btn-ghost !p-2"
                          title="Bağla"
                        >
                          <Icon name="x" size={18} />
                        </button>
                      </div>
                    </div>

                    <div className="relative">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A7A7A7]">
                        <Icon name="search" size={15} />
                      </span>
                      <input
                        type="text"
                        autoFocus
                        placeholder="Məktəb adı üzrə sürətli axtar..."
                        value={adminSchoolSearch}
                        onChange={(e) => setAdminSchoolSearch(e.target.value)}
                        className="gd-search !h-9 !pl-9 !text-sm w-full"
                      />
                    </div>

                    <div className="flex-1 overflow-y-auto pr-1">
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                        {matchedSchools.map((s, idx) => {
                          const isSelected = selectedSchoolFilter === s.id;
                          return (
                            <button
                              key={s.id}
                              type="button"
                              onClick={() => {
                                setSelectedSchoolFilter(s.id);
                                setSelectedTeacher(null);
                                setAdminSchoolModalOpen(false);
                              }}
                              className={`p-3 rounded-[12px] text-left flex items-center justify-between gap-2 transition border ${
                                isSelected
                                  ? lightMode
                                    ? "bg-[#DCEBFA] border-[#1769AA] text-[#1769AA] font-bold shadow-sm"
                                    : "bg-[#1769AA]/25 border-[#3B82F6] text-white font-bold shadow-[0_0_14px_rgba(59,130,246,0.28)]"
                                  : "criteria-level-btn"
                              }`}
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <span className="gd-mono text-[11px] opacity-65 w-5 shrink-0">{idx + 1}.</span>
                                <span className="text-xs sm:text-[13px] leading-snug truncate font-semibold">
                                  {s.name}
                                </span>
                              </div>
                              {isSelected && <Icon name="check" size={15} className="shrink-0" />}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* =========================================================
                TEACHERS MANAGEMENT & EXCEL IMPORT MODAL
               ========================================================= */}
            {teachersModalOpen && (() => {
              const q = teacherModalSearch.trim().toLowerCase();
              const filteredList = q
                ? mySchoolTeachers.filter((t) =>
                  (t.full_name || "").toLowerCase().includes(q) ||
                  (t.specialty || "").toLowerCase().includes(q) ||
                  (isRts && getSchoolName(t.school_id).toLowerCase().includes(q))
                )
                : mySchoolTeachers;

              return (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setTeachersModalOpen(false)}>
                  <div className="gd-card max-w-3xl w-full max-h-[88vh] flex flex-col p-5 sm:p-6 space-y-4" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#282828]">
                      <div>
                        <div className="gd-overline text-[#4ADE80]">
                          {isRts ? "Babək RTŞ • Bütün Məktəblər" : getSchoolName(user.school_id)}
                        </div>
                        <h2 className="text-lg sm:text-xl font-bold text-white mt-0.5 flex items-center gap-2">
                          <Icon name="users" size={20} className="text-[#1DB954]" />
                          <span>Müəllim Siyahısı ({mySchoolTeachers.length})</span>
                        </h2>
                        <p className="text-xs text-[#A7A7A7] mt-1">
                          {isRts
                            ? "Admin olaraq bütün məktəblərin yüklədiyi müəllimləri görürsünüz."
                            : "Yalnız sizin məktəbə aid müəllimlər görünür. Dərs dinləmə zamanı siyahıdan birbaşa seçilə bilər."}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setTeachersModalOpen(false)}
                        className="gd-btn-ghost !p-2"
                        title="Bağla"
                      >
                        <Icon name="x" size={18} />
                      </button>
                    </div>

                    {/* Excel Import + Manual Add (School Staff Only) */}
                    {!isRts && (
                      <div className="space-y-3 p-3.5 rounded-[12px] bg-[#181818] border border-[#282828]">
                        <div className="flex flex-wrap items-center justify-between gap-2.5">
                          <div className="text-xs text-[#B3B3B3]">
                            Excel sütunları: <b className="text-white">Soyad</b>, <b className="text-white">Ad</b>, <b className="text-white">Ata adı</b> (və ya tək sütunda tam ad) + <b className="text-white">İxtisas</b>
                          </div>
                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={downloadTeacherTemplate}
                              className="gd-btn-secondary !h-8 !px-3.5 !text-xs flex items-center gap-1.5"
                            >
                              <Icon name="download" size={13} />
                              <span>Nümunə Excel</span>
                            </button>
                            <label className="gd-btn-primary !h-8 !px-4 !text-xs flex items-center gap-1.5 cursor-pointer">
                              <Icon name="upload" size={13} />
                              <span>{importingTeachers ? "Yüklənir..." : "Excel-dən Yüklə (.xlsx)"}</span>
                              <input
                                type="file"
                                accept=".xlsx,.xls,.csv"
                                onChange={handleImportTeachersExcel}
                                disabled={importingTeachers}
                                className="hidden"
                              />
                            </label>
                          </div>
                        </div>

                        <form onSubmit={handleAddManualTeacher} className="grid grid-cols-12 gap-2 pt-2 border-t border-[#282828]">
                          <input
                            type="text"
                            placeholder="Ad, Soyad, Ata adı..."
                            value={newTeacherName}
                            onChange={(e) => setNewTeacherName(e.target.value)}
                            className="gd-input !h-9 col-span-12 sm:col-span-5"
                          />
                          <input
                            type="text"
                            placeholder="İxtisas (məs: Riyaziyyat)..."
                            value={newTeacherSpec}
                            onChange={(e) => setNewTeacherSpec(e.target.value)}
                            className="gd-input !h-9 col-span-8 sm:col-span-4"
                          />
                          <button type="submit" className="gd-btn-secondary !h-9 !text-xs font-bold col-span-4 sm:col-span-3 flex items-center justify-center gap-1">
                            <Icon name="plus" size={14} />
                            <span>Əlavə et</span>
                          </button>
                        </form>
                      </div>
                    )}

                    {/* Search inside modal */}
                    <div className="relative">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#B3B3B3]">
                        <Icon name="search" size={15} />
                      </span>
                      <input
                        type="text"
                        placeholder={isRts ? "Müəllim, ixtisas və ya məktəb axtar..." : "Müəllim və ya ixtisas üzrə axtar..."}
                        value={teacherModalSearch}
                        onChange={(e) => setTeacherModalSearch(e.target.value)}
                        className="gd-search !h-9 !pl-9 !text-sm w-full"
                      />
                    </div>

                    {/* Teacher List */}
                    <div className="flex-1 overflow-y-auto space-y-1.5 pr-1 min-h-[180px]">
                      {filteredList.length === 0 ? (
                        <div className="py-10 text-center text-sm text-[#A7A7A7]">
                          {mySchoolTeachers.length === 0
                            ? "Siyahı boşdur. Yuxarıdakı \"Excel-dən Yüklə\" düyməsi ilə müəllimləri əlavə edin."
                            : "Axtarışa uyğun müəllim tapılmadı."}
                        </div>
                      ) : (
                        filteredList.map((t, idx) => (
                          <div
                            key={t.id}
                            className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-[10px] bg-[#181818] hover:bg-[#222222] transition"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <span className="gd-mono text-xs text-[#A7A7A7] w-6 shrink-0">{idx + 1}.</span>
                              <div className="min-w-0">
                                <div className="text-sm font-bold text-white truncate">{t.full_name}</div>
                                <div className="flex flex-wrap items-center gap-2 mt-0.5">
                                  {t.specialty && (
                                    <span className="text-xs text-[#4ADE80] font-medium">{t.specialty}</span>
                                  )}
                                  {isRts && (
                                    <span className="text-[11px] text-[#A7A7A7]">• {getSchoolName(t.school_id)}</span>
                                  )}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              {!isRts && tab === "new" && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setTeacherName(t.full_name);
                                    setTeachersModalOpen(false);
                                  }}
                                  className="gd-btn-primary !h-7 !px-3 !text-xs"
                                >
                                  Seç
                                </button>
                              )}
                              {!isRts && (
                                <button
                                  type="button"
                                  onClick={() => handleDeleteTeacher(t)}
                                  className="gd-btn-ghost !p-1.5 text-[#A7A7A7] hover:text-[#E22134]"
                                  title="Müəllimi sil"
                                >
                                  <Icon name="trash" size={14} />
                                </button>
                              )}
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        </>
      );
    }

    class AppErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { err: null }; }
  static getDerivedStateFromError(err) { return { err }; }
  render() {
    if (this.state.err) {
      return (
        <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 24, textAlign: "center", background: "#09090b", color: "#fff" }}>
          <div style={{ maxWidth: 420 }}>
            <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>Yükləmə xətası baş verdi</div>
            <div style={{ fontSize: 13, color: "#a1a1aa", marginBottom: 16 }}>{String(this.state.err?.message || this.state.err)}</div>
            <button onClick={() => window.location.reload()} style={{ padding: "10px 20px", borderRadius: 999, background: "#1769AA", color: "#fff", border: "none", fontWeight: 700, cursor: "pointer" }}>
              Səhifəni yenilə
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

(function mountApp() {
  const rootEl = document.getElementById("root");
  if (!rootEl) return;
  if (ReactDOM.createRoot) {
    ReactDOM.createRoot(rootEl).render(<AppErrorBoundary><App /></AppErrorBoundary>);
  } else {
    ReactDOM.render(<AppErrorBoundary><App /></AppErrorBoundary>, rootEl);
  }
})();