// src/lib/content-kultum.ts
// Naskah Kultum Ramadhan 1448 H (30 hari x 2: tarawih & bakda subuh).
// Struktur identik dengan Khutbah: `bagian` = array {judul, isi: string[]}.
// Diseed ke tabel posts via seedSite() di site-data.ts.

import type { BagianKhutbah } from "@/lib/content";

export type Kultum = {
  slug: string;
  judul: string;
  tanggal: string; // ISO "YYYY-MM-DD"
  kategori: string; // "N Ramadhan 1448 H"
  penulis: string;
  gambar: string;
  ringkasan: string;
  bagian: BagianKhutbah[];
  populer: number;
};

export const kultum: Kultum[] = [
  {
    slug: "hari-1",
    judul: "Kultum Ramadhan Hari ke-1",
    tanggal: "2027-02-08",
    kategori: "1 Ramadhan 1448 H",
    penulis: "Majelis Tabligh PCM Wedi",
    gambar: "/covers/kultum-01.svg",
    ringkasan: "Menyambut kedatangan Ramadhan dengan hati gembira dan memantapkan niat serta keikhlasan sebagai ruh ibadah puasa.",
    bagian: [
      {
        judul: "Kultum Tarawih — Menyambut Ramadhan dengan Hati Gembira",
        isi: [
          "Assalamualaikum warahmatullahi wabarakatuh. Segala puji bagi Allah yang telah mempertemukan kita kembali dengan bulan yang mulia, bulan Ramadhan 1448 Hijriah. Hari ini adalah hari pertama kita menjalankan ibadah puasa, dan menjadi kesempatan emas untuk mengawalinya dengan penuh kegembiraan serta rasa syukur yang mendalam kepada Allah.",
          "Rasulullah shallallahu alaihi wa sallam menyampaikan bahwa barangsiapa berbahagia dengan datangnya Ramadhan, maka Allah mengharamkan jasadnya dari api neraka. Kegembiraan menyambut Ramadhan bukanlah kesenangan duniawi semata, melainkan kebahagiaan hati karena Allah masih memberi kita umur, kesehatan, dan kesempatan untuk kembali beribadah di bulan yang agung ini. Sungguh, berapa banyak saudara kita tahun lalu yang masih bersama kita, namun kini telah tiada dan tidak lagi merasakan Ramadhan.",
          "Para sahabat dahulu berdoa selama enam bulan agar dipertemukan kembali dengan Ramadhan, dan berdoa selama enam bulan setelahnya agar amal-amal mereka diterima. Mereka memahami betul bahwa di bulan ini pintu surga dibuka, pintu neraka ditutup, dan setan-setan dibelenggu. Sungguh sebuah anugerah besar yang tidak sepantasnya kita sia-siakan dengan kelalaian dan kemalasan.",
          "Maka sambutlah Ramadhan ini dengan hati yang lapang dan niat yang lurus. Jadikan setiap detiknya sebagai ladang amal, setiap harinya sebagai kesempatan memperbaiki diri, dan setiap malamnya sebagai ruang untuk mendekat kepada Allah. Orang yang bergembira karena ibadah akan merasakan manisnya ketaatan, sehingga menjalankan puasa terasa ringan dan menyenangkan meski menahan lapar dan haus.",
          "Semoga Allah menerima puasa dan seluruh amal ibadah kita di bulan yang penuh berkah ini, serta menguatkan kita untuk istiqamah hingga akhir Ramadhan. Aamiin ya rabbal alamin. Wassalamualaikum warahmatullahi wabarakatuh.",
        ],
      },
      {
        judul: "Kultum Bakda Subuh — Niat, Rukun Puasa, dan Keikhlasan",
        isi: [
          "Assalamualaikum warahmatullahi wabarakatuh. Saudaraku yang dirahmati Allah, pagi ini kita resmi memulai ibadah puasa Ramadhan. Sebelum beraktivitas, marilah kita teguhkan kembali pemahaman tentang niat dan rukun puasa, agar ibadah kita sah dan bernilai di sisi Allah.",
          "Rasulullah shallallahu alaihi wa sallam bersabda bahwa setiap amal bergantung pada niatnya. Niat puasa adalah tekad di dalam hati untuk berpuasa karena Allah semata, yang diresapkan pada malam hari atau sebelum terbit fajar. Niat tidak harus diucapkan dengan suara keras, cukup di dalam hati, namun ia harus hadir dengan penuh kesadaran dan kesungguhan.",
          "Rukun puasa ada dua hal pokok yang wajib kita jaga. Pertama, menahan diri dari segala yang membatalkan puasa seperti makan, minum, dan segala hal yang membatalkannya. Kedua, dilakukan dari terbit fajar hingga terbenam matahari. Keduanya harus dijalani dengan penuh kesadaran, bukan sekadar menahan lapar dan haus tanpa makna.",
          "Yang paling penting dari semua itu adalah keikhlasan, sebab puasa adalah ibadah yang paling dekat dengan rahasia antara hamba dan Tuhannya. Allah berfirman dalam hadits qudsi bahwa puasa adalah milik-Nya dan Dialah yang akan membalasnya secara langsung. Tidak ada seorang pun yang tahu apakah seseorang benar-benar berpuasa, kecuali Allah semata yang Maha Mengetahui isi hati.",
          "Mari kita jaga niat dan keikhlasan sejak hari pertama ini, agar puasa kita tidak hanya menggugurkan kewajiban, tetapi juga melahirkan ketakwaan yang nyata dalam sikap dan perbuatan sehari-hari. Semoga Allah menerima amal ibadah kita dan memudahkan kita sepanjang bulan ini. Wassalamualaikum warahmatullahi wabarakatuh.",
        ],
      },
    ],
    populer: 300,
  },
  {
    slug: "hari-2",
    judul: "Kultum Ramadhan Hari ke-2",
    tanggal: "2027-02-09",
    kategori: "2 Ramadhan 1448 H",
    penulis: "Majelis Tabligh PCM Wedi",
    gambar: "/covers/kultum-02.svg",
    ringkasan: "Menggali hikmah terdalam puasa yaitu lahirnya ketakwaan, serta menghidupkan sunnah sahur dengan adab yang benar.",
    bagian: [
      {
        judul: "Kultum Tarawih — Hikmah di Balik Puasa (la'allakum tattaqun)",
        isi: [
          "Assalamualaikum warahmatullahi wabarakatuh. Saudaraku sekalian, malam ini mari kita renungkan kembali tujuan utama diwajibkannya puasa. Allah Taala berfirman dalam Al Quran bahwa puasa diwajibkan atas orang-orang beriman agar kalian bertakwa, la'allakum tattaqun.",
          "Takwa berarti menjaga diri dari segala yang dibenci Allah dan berusaha menaati seluruh perintah-Nya dengan penuh kesungguhan. Puasa melatih kita menahan hal-hal yang sebenarnya halal, seperti makan dan minum di siang hari. Jika yang halal saja mampu kita tahan semata-mata karena Allah, tentu perkara yang haram akan jauh lebih mudah untuk kita tinggalkan.",
          "Di balik rasa lapar dan haus, tersimpan hikmah yang agung. Kita diajak merasakan penderitaan saudara-saudara kita yang kekurangan, sehingga tumbuh rasa empati dan kepedulian. Hati yang semula keras menjadi lembut, tangan yang semula kikir menjadi ringan untuk berbagi kepada sesama, dan mata yang semula buta terhadap penderitaan orang lain menjadi peka dan tergerak untuk menolong.",
          "Puasa juga melatih kedisiplinan dan pengendalian diri. Orang yang mampu mengatur hawa nafsunya akan menjadi pribadi yang tenang, jujur, dan bertanggung jawab. Kekuatan menahan diri inilah yang membentuk karakter mulia yang berbuah ketakwaan, baik saat sendirian maupun di hadapan orang banyak.",
          "Semoga Allah menjadikan kita termasuk orang-orang yang bertakwa, bukan sekadar orang yang menahan lapar dan haus tanpa memperoleh hikmahnya. Aamiin ya rabbal alamin. Wassalamualaikum warahmatullahi wabarakatuh.",
        ],
      },
      {
        judul: "Kultum Bakda Subuh — Keutamaan Sahur dan Adabnya",
        isi: [
          "Assalamualaikum warahmatullahi wabarakatuh. Jamaah subuh yang dimuliakan Allah, di antara sunnah yang sering kita remehkan adalah sahur. Padahal sahur adalah bekal kekuatan bagi orang yang berpuasa dan mengandung keberkahan yang sangat besar.",
          "Rasulullah shallallahu alaihi wa sallam bersabda agar kita bersahur, karena dalam makanan sahur terdapat keberkahan. Keberkahan itu berupa kekuatan menjalani ibadah di siang hari, kesehatan tubuh, dan pahala karena mengikuti sunnah beliau. Bangun di sepertiga malam untuk sahur juga membuka peluang bagi kita untuk melaksanakan ibadah yang lain, seperti shalat tahajud dan berdoa.",
          "Adab sahur yang diajarkan Rasulullah adalah mengakhirkannya, yaitu mendekati waktu imsak. Beliau juga menganjurkan makan kurma sebagai makanan sahur yang baik, karena kurma mengandung gula alami yang memberi energi secara bertahap sehingga tubuh tidak cepat lemas sepanjang hari.",
          "Selain menyantap makanan, perbanyaklah doa dan istighfar di waktu sahur. Waktu sebelum fajar adalah saat yang mustajab, ketika Allah turun ke langit dunia dan mengabulkan permintaan hamba-Nya yang berdoa. Sungguh sayang jika waktu sebaik itu hanya diisi dengan makanan semata tanpa munajat kepada Allah.",
          "Mulai hari ini, mari kita jaga sahur dengan niat ibadah dan adab yang benar, agar puasa kita semakin sempurna dan penuh berkah. Semoga Allah memberkahi setiap suapan sahur kita dan menjadikannya penguat dalam menjalani ibadah. Wassalamualaikum warahmatullahi wabarakatuh.",
        ],
      },
    ],
    populer: 293,
  },
  {
    slug: "hari-3",
    judul: "Kultum Ramadhan Hari ke-3",
    tanggal: "2027-02-10",
    kategori: "3 Ramadhan 1448 H",
    penulis: "Majelis Tabligh PCM Wedi",
    gambar: "/covers/kultum-03.svg",
    ringkasan: "Mengenang kebahagiaan orang berpuasa saat berbuka beserta doanya, dan pentingnya menjaga lisan selama berpuasa.",
    bagian: [
      {
        judul: "Kultum Tarawih — Keutamaan Berbuka Puasa dan Doa Berbuka",
        isi: [
          "Assalamualaikum warahmatullahi wabarakatuh. Saudaraku yang berbahagia, di antara momen yang paling dinanti orang berpuasa adalah waktu berbuka. Bagi orang beriman, berbuka bukan sekadar melepas dahaga, melainkan saat yang penuh keberkahan dan kebahagiaan sejati.",
          "Rasulullah shallallahu alaihi wa sallam bersabda bahwa orang yang berpuasa memiliki dua kebahagiaan, yaitu kebahagiaan ketika berbuka dan kebahagiaan ketika berjumpa dengan Tuhannya kelak. Betapa indahnya, rasa lapar dan haus seharian berubah menjadi kebahagiaan yang bernilai ibadah di sisi Allah.",
          "Sunnah yang dianjurkan adalah menyegerakan berbuka ketika matahari terbenam. Rasulullah bersabda bahwa manusia senantiasa berada dalam kebaikan selama mereka menyegerakan berbuka. Beliau juga menganjurkan untuk berbuka dengan kurma atau air putih sebelum menunaikan shalat maghrib, karena hal itu menyehatkan tubuh setelah seharian berpuasa.",
          "Jangan lupakan doa berbuka, karena doa orang yang berpuasa ketika berbuka tidak akan tertolak. Kita berdoa memohon kepada Allah agar puasa kita diterima, dosa-dosa diampuni, dan rezeki diberkahi. Inilah saat terbaik untuk memanjatkan segala hajat dan harapan kita kepada Allah.",
          "Maka nikmatilah waktu berbuka dengan penuh syukur dan doa, serta ajaklah keluarga untuk berbuka bersama dalam suasana yang penuh kehangatan dan kebersamaan. Semoga Allah menerima puasa kita hari ini dan mengampuni segala dosa kita. Aamiin ya rabbal alamin. Wassalamualaikum warahmatullahi wabarakatuh.",
        ],
      },
      {
        judul: "Kultum Bakda Subuh — Menjaga Lisan Saat Berpuasa",
        isi: [
          "Assalamualaikum warahmatullahi wabarakatuh. Jamaah subuh yang dimuliakan Allah, puasa bukan sekadar menahan makan dan minum. Puasa yang sempurna juga menuntut kita menjaga seluruh anggota tubuh, terutama lisan yang menjadi sumber banyak dosa.",
          "Rasulullah shallallahu alaihi wa sallam bersabda bahwa barangsiapa tidak meninggalkan perkataan dusta dan perbuatan buruk, maka Allah tidak membutuhkan lapar dan hausnya. Ini adalah peringatan keras agar puasa kita tidak kehilangan makna hanya karena lisan yang tidak terjaga.",
          "Di bulan Ramadhan, biasakanlah berkata yang baik atau diam. Lisan yang gemar menggunjing, memfitnah, berbohong, dan mencaci akan merusak pahala puasa. Padahal di bulan yang mulia ini, kita justru berharap setiap amal dilipatgandakan pahalanya oleh Allah.",
          "Jadikan Ramadhan sebagai madrasah untuk melatih lisan. Gantikan perkataan sia-sia dengan dzikir, membaca Al Quran, dan ucapan yang menyejukkan hati orang lain. Lisan yang terjaga akan menjaga pula hati dari penyakit iri, dengki, dan prasangka buruk terhadap sesama.",
          "Semoga Allah menjaga lisan kita dari segala perkataan yang tidak diridhai, dan menjadikan puasa kita puasa yang sempurna dan diterima. Aamiin ya rabbal alamin. Wassalamualaikum warahmatullahi wabarakatuh.",
        ],
      },
    ],
    populer: 286,
  },
  {
    slug: "hari-4",
    judul: "Kultum Ramadhan Hari ke-4",
    tanggal: "2027-02-11",
    kategori: "4 Ramadhan 1448 H",
    penulis: "Majelis Tabligh PCM Wedi",
    gambar: "/covers/kultum-04.svg",
    ringkasan: "Menelusuri sejarah dan keutamaan shalat tarawih, serta memupuk kesabaran yang menjadi separuh dari keimanan.",
    bagian: [
      {
        judul: "Kultum Tarawih — Shalat Tarawih: Sejarah dan Keutamaannya",
        isi: [
          "Assalamualaikum warahmatullahi wabarakatuh. Jamaah tarawih yang dimuliakan Allah, malam ini kita sedang menghidupkan salah satu ibadah khas Ramadhan, yaitu shalat tarawih. Ibadah ini memiliki sejarah yang indah dan keutamaan yang sangat agung.",
          "Shalat tarawih adalah shalat malam di bulan Ramadhan yang dilakukan setelah shalat isya. Rasulullah shallallahu alaihi wa sallam pernah mengerjakannya secara berjamaah selama beberapa malam, namun kemudian menghentikannya karena khawatir akan diwajibkan atas umatnya. Setelah beliau wafat, para sahabat menghidupkan kembali shalat tarawih berjamaah di bawah kepemimpinan Umar bin Khattab radhiyallahu anhu.",
          "Rasulullah bersabda bahwa barangsiapa mendirikan shalat malam di bulan Ramadhan dengan penuh keimanan dan mengharap pahala dari Allah, maka dosa-dosanya yang telah lalu akan diampuni. Sungguh sebuah jaminan ampunan yang sangat kita butuhkan sebagai hamba yang tidak luput dari dosa dan kesalahan.",
          "Tarawih hendaknya dilakukan dengan tenang, tumakninah, dan tidak tergesa-gesa. Jumlah rakaatnya boleh berbeda-beda, yang terpenting adalah kekhusyukan dan keistiqamahan dalam menjalankannya. Ibadah ini juga menjadi sarana mempererat silaturahmi antar jamaah serta menghidupkan masjid di malam hari.",
          "Mari kita jaga shalat tarawih sepanjang bulan ini dengan penuh semangat, karena Ramadhan hanya datang sekali dalam setahun dan tidak ada yang menjamin kita bertemu lagi tahun depan. Semoga Allah mengampuni dosa-dosa kita dan menerima shalat malam kita. Aamiin ya rabbal alamin. Wassalamualaikum warahmatullahi wabarakatuh.",
        ],
      },
      {
        judul: "Kultum Bakda Subuh — Sabar Adalah Separuh dari Iman",
        isi: [
          "Assalamualaikum warahmatullahi wabarakatuh. Jamaah subuh yang dirahmati Allah, puasa adalah ibadah kesabaran. Karena itu, bulan Ramadhan menjadi momentum terbaik untuk melatih dan menumbuhkan kesabaran dalam diri kita.",
          "Rasulullah shallallahu alaihi wa sallam bersabda bahwa puasa adalah separuh dari kesabaran, dan kesabaran adalah separuh dari iman. Dari sini kita memahami betapa mulianya kedudukan orang yang bersabar, karena imannya teguh dan jiwanya kokoh dalam menghadapi setiap ujian kehidupan.",
          "Kesabaran tidak hanya berarti menahan diri dari makan dan minum. Sabar juga berarti menahan amarah ketika disakiti, menahan lisan dari keluh kesah, dan menahan hati dari berputus asa. Rasulullah mengajarkan agar ketika dicaci atau diajak bertengkar, orang yang berpuasa cukup berkata bahwa dirinya sedang berpuasa.",
          "Allah menjanjikan balasan yang sempurna bagi orang-orang yang sabar, yaitu pahala yang tidak terbatas. Di tengah godaan dan ujian hidup yang datang silih berganti, kesabaran menjadi perisai yang menjaga iman kita tetap tegak dan tidak goyah.",
          "Mari jadikan puasa hari demi hari sebagai latihan kesabaran, sehingga setelah Ramadhan berlalu, kesabaran itu tetap melekat dalam keseharian kita. Semoga Allah menggolongkan kita di antara orang-orang yang sabar dan dicintai-Nya. Wassalamualaikum warahmatullahi wabarakatuh.",
        ],
      },
    ],
    populer: 279,
  },
  {
    slug: "hari-5",
    judul: "Kultum Ramadhan Hari ke-5",
    tanggal: "2027-02-12",
    kategori: "5 Ramadhan 1448 H",
    penulis: "Majelis Tabligh PCM Wedi",
    gambar: "/covers/kultum-05.svg",
    ringkasan: "Mendorong semangat bersedekah yang dilipatgandakan di bulan Ramadhan dan menegaskan bahwa sepuluh hari pertama adalah fase rahmah.",
    bagian: [
      {
        judul: "Kultum Tarawih — Keutamaan Bersedekah di Bulan Ramadhan",
        isi: [
          "Assalamualaikum warahmatullahi wabarakatuh. Saudaraku yang dimuliakan Allah, di antara amal yang paling utama di bulan Ramadhan adalah bersedekah. Bulan ini adalah musim menuai pahala, dan sedekah menjadi salah satu ladangnya yang paling subur dan menguntungkan.",
          "Rasulullah shallallahu alaihi wa sallam adalah manusia yang paling dermawan, dan kedermawanan beliau semakin bertambah di bulan Ramadhan. Beliau bagaikan angin yang berhembus membawa kebaikan, tidak pernah menahan diri untuk memberi kepada siapa pun yang membutuhkan.",
          "Allah berjanji melipatgandakan pahala sedekah hingga berlipat-lipat, seperti sebutir benih yang menumbuhkan tujuh bulir dan setiap bulir berisi seratus biji. Di bulan Ramadhan yang penuh berkah ini, setiap kebaikan dilipatgandakan lebih besar lagi oleh Allah bagi siapa yang bersedekah dengan ikhlas.",
          "Sedekah juga tidak akan mengurangi harta, justru menambah keberkahannya. Ia memadamkan murka Allah, membersihkan jiwa dari sifat kikir, dan menolak bala. Tidak harus menunggu kaya, bersedekahlah meski hanya dengan sebutir kurma, seteguk air, atau senyuman yang tulus kepada sesama.",
          "Mari kita buka tangan dan hati selebar-lebarnya di bulan ini, membantu fakir miskin, anak yatim, dan siapa saja yang membutuhkan uluran tangan. Semoga Allah menerima sedekah kita dan menggantinya dengan kebaikan yang berlipat ganda di dunia dan akhirat. Wassalamualaikum warahmatullahi wabarakatuh.",
        ],
      },
      {
        judul: "Kultum Bakda Subuh — Ramadhan Bulan Rahmah (10 Hari Pertama)",
        isi: [
          "Assalamualaikum warahmatullahi wabarakatuh. Jamaah subuh yang dirahmati Allah, saat ini kita berada di sepuluh hari pertama bulan Ramadhan. Fase ini disebut sebagai fase rahmah, yaitu curahan kasih sayang Allah yang begitu melimpah kepada hamba-hamba-Nya.",
          "Dalam sebuah riwayat disebutkan bahwa awal Ramadhan adalah rahmah, pertengahannya adalah maghfirah, dan akhirnya adalah pembebasan dari api neraka. Karena itu, sepuluh hari pertama ini adalah kesempatan emas untuk menyelami dan meraih kasih sayang Allah yang tidak terbatas.",
          "Rahmah Allah di bulan ini tampak dari dibukanya pintu surga, ditutupnya pintu neraka, dan dibelenggunya setan-setan. Allah juga mengampuni dosa-dosa orang yang berpuasa dengan penuh keimanan dan mengharap pahala. Sungguh, tidak ada yang lebih berbahagia dari orang yang mendapatkan rahmat-Nya.",
          "Sebagai hamba yang merindukan kasih sayang-Nya, mari kita sambut rahmah ini dengan memperbanyak taubat, istighfar, dan amal kebaikan. Jangan biarkan satu hari pun berlalu tanpa amal, karena kita tidak tahu apakah tahun depan masih berkesempatan bertemu kembali dengan Ramadhan.",
          "Semoga Allah melimpahkan rahmat dan kasih sayang-Nya kepada kita sekeluarga, serta memudahkan kita menjalani sisa hari-hari Ramadhan ini dengan penuh keimanan. Aamiin ya rabbal alamin. Wassalamualaikum warahmatullahi wabarakatuh.",
        ],
      },
    ],
    populer: 272,
  },
  {
    slug: "hari-6",
    judul: "Kultum Ramadhan Hari ke-6",
    tanggal: "2027-02-13",
    kategori: "6 Ramadhan 1448 H",
    penulis: "Majelis Tabligh PCM Wedi",
    gambar: "/covers/kultum-06.svg",
    ringkasan: "Mengenal Al-Qur'an sebagai mukjizat dan petunjuk hidup serta mempelajari adab membacanya agar bernilai ibadah.",
    bagian: [
      {
        judul: "Kultum Tarawih — Al-Qur'an: Mukjizat dan Petunjuk Hidup",
        isi: [
          "Assalamu'alaikum warahmatullahi wabarakatuh. Bapak, Ibu, dan saudara-saudari kaum muslimin yang dirahmati Allah. Alhamdulillah, pada malam yang penuh berkah ini kita kembali berkesempatan menunaikan shalat tarawih dan mendengarkan kultum bersama. Semoga Allah menerima seluruh amal ibadah kita di bulan Ramadhan yang mulia ini.",
          "Allah subhanahu wa ta'ala berfirman dalam surat Al-Baqarah ayat 2, 'Kitab Al-Qur'an ini tidak ada keraguan di dalamnya, menjadi petunjuk bagi orang-orang yang bertakwa.' Ayat ini menegaskan bahwa Al-Qur'an bukan sekadar kumpulan tulisan, melainkan pedoman hidup yang menuntun manusia dari kegelapan menuju cahaya. Isinya mengatur seluruh aspek kehidupan, dari hubungan manusia dengan Allah, dengan sesama, hingga dengan alam semesta. Barang siapa menjadikannya pegangan, ia tidak akan tersesat selamanya.",
          "Al-Qur'an adalah mukjizat terbesar yang diberikan Allah kepada Nabi Muhammad shallallahu 'alaihi wa sallam. Tidak ada satu pun manusia yang mampu membuat satu surat semisalnya, sebagaimana tantangan Allah kepada orang-orang yang meragukannya. Keindahan bahasa, kedalaman makna, serta kebenaran isinya tetap terjaga sepanjang zaman tanpa perubahan sedikit pun. Kemukjizatan inilah yang membuktikan bahwa Al-Qur'an benar-benar firman Allah, bukan karangan manusia.",
          "Al-Qur'an diturunkan tepat pada bulan Ramadhan, bulan yang sedang kita jalani saat ini. Inilah sebabnya bulan Ramadhan disebut syahrul Qur'an atau bulan Al-Qur'an. Malam diturunkannya Al-Qur'an, yaitu Lailatul Qadar, juga berada di bulan yang mulia ini. Keistimewaan ini seharusnya semakin menguatkan tekad kita untuk lebih dekat dengan kitab suci ini, baik dengan membaca, mempelajari, maupun mengamalkan isinya.",
          "Marilah kita jadikan Al-Qur'an sebagai sahabat sejati dalam kehidupan sehari-hari. Semoga Allah menjadikan kita termasuk orang-orang yang mencintai Al-Qur'an, mengamalkannya, dan kelak mendapatkan syafaatnya di hari kiamat. Aamiin ya rabbal 'alamin. Wassalamu'alaikum warahmatullahi wabarakatuh.",
        ],
      },
      {
        judul: "Kultum Bakda Subuh — Adab Membaca Al-Qur'an",
        isi: [
          "Assalamu'alaikum warahmatullahi wabarakatuh. Para jamaah subuh yang dimuliakan Allah. Semoga shalat subuh kita pagi ini menjadi pembuka keberkahan dan rahmat sepanjang hari. Pada kesempatan yang singkat ini, izinkan saya menyampaikan kultum tentang adab membaca Al-Qur'an.",
          "Al-Qur'an adalah firman Allah yang mulia, maka membacanya memiliki adab yang perlu kita jaga. Di antaranya adalah bersuci terlebih dahulu dengan berwudhu, duduk dengan tenang, dan menghadap kiblat. Hendaklah juga kita membaca dalam keadaan bersih dari hadas besar maupun hadas kecil. Membaca dalam keadaan suci menunjukkan penghormatan kita kepada kalamullah yang agung.",
          "Allah berfirman dalam surat Al-Muzzammil ayat 4, 'Dan bacalah Al-Qur'an itu dengan tartil.' Tartil berarti membaca dengan perlahan, tenang, dan tidak tergesa-gesa, serta memperhatikan hukum bacaan atau tajwidnya. Membaca dengan tartil juga berarti membaguskan pelafalan setiap huruf sesuai makhrajnya. Dengan membaca perlahan, kita lebih mudah meresapi makna setiap ayat yang kita baca. Bahkan para ulama menganjurkan kita untuk mengulang-ulang ayat tertentu hingga maknanya semakin meresap dan membekas di dalam hati, karena membaca Al-Qur'an hakikatnya adalah berdialog dengan Allah.",
          "Adab berikutnya adalah menghayati dan merenungi isi ayat yang dibaca. Ketika membaca ayat tentang rahmat, hendaklah kita berharap dan memohon rahmat Allah. Ketika membaca ayat tentang azab, hendaklah kita memohon perlindungan kepada Allah. Dengan begitu, bacaan Al-Qur'an tidak sekadar di lisan, tetapi meresap ke dalam hati dan mempengaruhi perilaku kita sehari-hari.",
          "Mari kita biasakan membaca Al-Qur'an dengan adab yang baik, terutama di bulan Ramadhan yang penuh pahala ini. Semoga Allah menjadikan kita hamba yang gemar membaca, memahami, dan mengamalkan Al-Qur'an. Aamiin. Wassalamu'alaikum warahmatullahi wabarakatuh.",
        ],
      },
    ],
    populer: 265,
  },
  {
    slug: "hari-7",
    judul: "Kultum Ramadhan Hari ke-7",
    tanggal: "2027-02-14",
    kategori: "7 Ramadhan 1448 H",
    penulis: "Majelis Tabligh PCM Wedi",
    gambar: "/covers/kultum-07.svg",
    ringkasan: "Menghidupkan tadarus Al-Qur'an di bulan Ramadhan dan meneguhkan keikhlasan dalam setiap amal.",
    bagian: [
      {
        judul: "Kultum Tarawih — Keutamaan Tadarus Al-Qur'an di Ramadhan",
        isi: [
          "Assalamu'alaikum warahmatullahi wabarakatuh. Jamaah tarawih yang dirahmati Allah. Ramadhan adalah bulan yang istimewa, bulan diturunkannya Al-Qur'an. Karena itu, tidak heran jika kegiatan tadarus atau membaca Al-Qur'an secara bersama-sama menjadi tradisi mulia yang sangat dianjurkan sepanjang bulan ini.",
          "Dalam sebuah hadits shahih disebutkan bahwa setiap malam di bulan Ramadhan, malaikat Jibril turun menemui Rasulullah shallallahu 'alaihi wa sallam untuk bertadarus Al-Qur'an bersama. Nabi membacakan Al-Qur'an kepada Jibril dan Jibril menyimaknya. Peristiwa ini terjadi setiap malam hingga akhir bulan Ramadhan. Ini menunjukkan betapa agungnya kegiatan tadarus di bulan Ramadhan.",
          "Rasulullah juga bersabda bahwa siapa yang membaca satu huruf dari Al-Qur'an, baginya satu kebaikan, dan satu kebaikan dilipatgandakan menjadi sepuluh kebaikan. Beliau menegaskan bahwa ia tidak mengatakan alif lam mim itu satu huruf, melainkan alif satu huruf, lam satu huruf, dan mim satu huruf. Bayangkan betapa banyaknya pahala yang bisa kita kumpulkan jika setiap hari kita menyempatkan diri membaca Al-Qur'an meski hanya beberapa ayat. Maka tidak ada alasan bagi kita untuk meninggalkan tilawah, sebab membaca sedikit dengan istiqamah lebih baik daripada membaca banyak namun jarang dilakukan.",
          "Tadarus bukan sekadar membaca, tetapi juga saling menyimak dan membenarkan bacaan satu sama lain. Kegiatan ini mempererat ukhuwah sesama jamaah dan menghidupkan suasana masjid di bulan Ramadhan. Dengan tadarus bersama, bacaan yang salah dapat dikoreksi sehingga kita belajar membaca Al-Qur'an dengan baik dan benar. Suasana masjid yang ramai dengan lantunan ayat suci menjadi tanda hidupnya ruh keislaman di tengah masyarakat.",
          "Mari kita semarakkan masjid-masjid kita dengan tadarus Al-Qur'an di sisa malam Ramadhan ini. Semoga Allah menjadikan Al-Qur'an sebagai penerang hati dan penyelamat kita di dunia dan akhirat. Aamiin. Wassalamu'alaikum warahmatullahi wabarakatuh.",
        ],
      },
      {
        judul: "Kultum Bakda Subuh — Ikhlas: Amal Tanpa Pamrih",
        isi: [
          "Assalamu'alaikum warahmatullahi wabarakatuh. Jamaah subuh yang dimuliakan Allah. Amal ibadah apa pun, sebesar apa pun bentuknya, akan sia-sia tanpa keikhlasan. Ikhlas adalah ruh dari setiap amal. Tanpanya, amal hanyalah gerak dan ucapan yang kosong tanpa nilai di sisi Allah.",
          "Allah berfirman dalam surat Al-Bayyinah ayat 5, 'Padahal mereka hanya diperintahkan untuk menyembah Allah dengan ikhlas menaati-Nya semata-mata karena menjalankan agama.' Ayat ini menegaskan bahwa ikhlas adalah syarat utama diterimanya ibadah. Ikhlas berarti mengerjakan amal semata-mata karena Allah, tanpa mengharap pujian atau balasan dari manusia. Ibadah yang dicampuri riya tidak akan sampai kepada Allah. Ikhlas juga berarti tidak merasa lebih mulia daripada orang lain hanya karena amal yang kita kerjakan, sebab hanya Allah yang berhak menilai amal hamba-Nya.",
          "Rasulullah shallallahu 'alaihi wa sallam bersabda, 'Sesungguhnya amal itu tergantung pada niatnya.' Niat yang ikhlas karena Allah akan menjadikan amal yang kecil menjadi besar pahalanya. Sebaliknya, amal yang tampak besar tetapi niatnya bukan karena Allah, maka nilainya menjadi kecil bahkan tidak bernilai sama sekali. Karena itu, sebelum beramal, luruskanlah terlebih dahulu niat di dalam hati.",
          "Di bulan Ramadhan ini, godaan untuk riya sering datang. Ada yang ingin terlihat paling rajin shalat, paling banyak sedekah, atau paling fasih membaca Al-Qur'an. Ada pula yang beramal karena ingin dipuji orang lain. Semua itu harus kita luruskan kembali, bahwa setiap amal kita semata-mata untuk mencari ridha Allah, bukan pujian manusia.",
          "Marilah kita menjaga keikhlasan dalam setiap amal, baik yang tampak maupun yang tersembunyi. Semoga Allah menerima seluruh amal ibadah kita dan menjauhkan kita dari sifat riya dan sum'ah. Aamiin. Wassalamu'alaikum warahmatullahi wabarakatuh.",
        ],
      },
    ],
    populer: 258,
  },
  {
    slug: "hari-8",
    judul: "Kultum Ramadhan Hari ke-8",
    tanggal: "2027-02-15",
    kategori: "8 Ramadhan 1448 H",
    penulis: "Majelis Tabligh PCM Wedi",
    gambar: "/covers/kultum-08.svg",
    ringkasan: "Meneladani kesabaran Nabi Ayyub AS dalam menghadapi ujian serta menjaga pandangan dan kebersihan hati.",
    bagian: [
      {
        judul: "Kultum Tarawih — Kisah Teladan: Kesabaran Nabi Ayyub AS",
        isi: [
          "Assalamu'alaikum warahmatullahi wabarakatuh. Jamaah tarawih yang dirahmati Allah. Malam ini kita akan merenungkan sebuah kisah penuh hikmah dari para nabi, yaitu kisah kesabaran Nabi Ayyub 'alaihis salam. Kisah ini menjadi pelajaran berharga tentang bagaimana seorang hamba menghadapi ujian dengan penuh ketabahan.",
          "Nabi Ayyub adalah hamba yang saleh, kaya raya, dan memiliki keluarga yang banyak. Namun Allah mengujinya dengan musibah yang berat secara bertahap. Hartanya habis, anak-anaknya meninggal, dan tubuhnya ditimpa penyakit yang berkepanjangan selama bertahun-tahun. Semua ujian itu tidak membuat imannya goyah sedikit pun, ia justru semakin mendekatkan diri kepada Allah.",
          "Dalam keadaan yang sangat sulit itu, Nabi Ayyub tetap berprasangka baik kepada Allah dan tidak pernah mengeluh. Ia tidak menyalahkan takdir, tidak pula berburuk sangka kepada Tuhannya. Ia justru memanjatkan doa yang diabadikan dalam surat Al-Anbiya ayat 83, 'Ya Tuhanku, sesungguhnya aku telah ditimpa penyakit, padahal Engkau Tuhan Yang Maha Penyayang dari semua yang penyayang.' Doa ini menunjukkan kelembutan hati seorang nabi yang tetap sopan kepada Tuhannya di tengah penderitaan. Sikap inilah yang kemudian diabadikan Allah sebagai teladan kesabaran bagi seluruh umat manusia hingga akhir zaman.",
          "Allah pun mengabulkan doa Nabi Ayyub. Allah menyembuhkan penyakitnya, mengembalikan hartanya, dan memberinya keturunan kembali. Inilah buah dari kesabaran. Dari kisah ini kita belajar bahwa ujian bukan tanda Allah membenci, melainkan bentuk kasih sayang untuk mengangkat derajat seorang hamba dan menguji kualitas keimanannya.",
          "Di bulan Ramadhan yang penuh rahmat ini, marilah kita meneladani kesabaran Nabi Ayyub dalam menghadapi berbagai ujian hidup. Semoga Allah menguatkan hati kita dan menggolongkan kita ke dalam golongan orang-orang yang sabar. Aamiin. Wassalamu'alaikum warahmatullahi wabarakatuh.",
        ],
      },
      {
        judul: "Kultum Bakda Subuh — Menjaga Pandangan dan Kemaksiatan Hati",
        isi: [
          "Assalamu'alaikum warahmatullahi wabarakatuh. Jamaah subuh yang dimuliakan Allah. Puasa Ramadhan bukan sekadar menahan lapar dan dahaga, tetapi juga menahan seluruh anggota badan dari perbuatan yang dilarang. Di antara yang perlu dijaga adalah pandangan mata dan kebersihan hati dari kemaksiatan.",
          "Allah berfirman dalam surat An-Nur ayat 30, 'Katakanlah kepada laki-laki yang beriman, hendaklah mereka menahan pandangannya dan memelihara kemaluannya; yang demikian itu lebih suci bagi mereka.' Ayat ini menunjukkan bahwa menjaga pandangan adalah perintah langsung dari Allah untuk menjaga kesucian diri. Perintah ini berlaku bagi laki-laki maupun perempuan yang beriman. Perintah ini menunjukkan bahwa kesucian diri harus dimulai dari menjaga pandangan sejak dini, sebelum godaan itu menguasai hati dan menyeret seseorang ke dalam perbuatan yang semakin jauh dari Allah.",
          "Pandangan mata adalah pintu masuk bagi berbagai kemaksiatan hati. Dari pandangan yang tidak terjaga, muncul angan-angan, hasad, dan dorongan-dorongan yang menjauhkan hati dari Allah. Sebaliknya, mata yang dijaga akan melahirkan hati yang bersih dan jiwa yang tenang. Karena itu, menjaga pandangan berarti menjaga hati, dan menjaga hati berarti menjaga seluruh amal ibadah kita.",
          "Puasa sejatinya melatih kita untuk menjaga pandangan. Ketika mata mulai melihat sesuatu yang diharamkan, segeralah palingkan dan alihkan kepada hal yang lebih bermanfaat. Ingatlah bahwa Allah selalu mengawasi setiap pandangan kita. Rasa malu kepada Allah inilah yang akan menjaga kita dari kemaksiatan, jauh lebih kuat daripada pengawasan manusia mana pun.",
          "Marilah kita jadikan Ramadhan sebagai sarana melatih mata dan hati agar semakin terjaga. Semoga Allah membersihkan hati kita dan menjadikan kita hamba yang senantiasa menjaga pandangan. Aamiin. Wassalamu'alaikum warahmatullahi wabarakatuh.",
        ],
      },
    ],
    populer: 251,
  },
  {
    slug: "hari-9",
    judul: "Kultum Ramadhan Hari ke-9",
    tanggal: "2027-02-16",
    kategori: "9 Ramadhan 1448 H",
    penulis: "Majelis Tabligh PCM Wedi",
    gambar: "/covers/kultum-09.svg",
    ringkasan: "Memahami syukur nikmat sebagai kunci keberkahan serta keutamaan shalat berjamaah dan memakmurkan masjid.",
    bagian: [
      {
        judul: "Kultum Tarawih — Syukur Nikmat: Kunci Keberkahan",
        isi: [
          "Assalamu'alaikum warahmatullahi wabarakatuh. Jamaah tarawih yang dirahmati Allah. Betapa banyak nikmat yang telah Allah berikan kepada kita, dari nikmat iman, kesehatan, keluarga, hingga kesempatan menjalankan ibadah Ramadhan ini. Namun, sudahkah kita mensyukurinya dengan sebaik-baiknya?",
          "Allah berfirman dalam surat Ibrahim ayat 7, 'Sesungguhnya jika kamu bersyukur, niscaya Aku akan menambah nikmat kepadamu, tetapi jika kamu mengingkari nikmat-Ku, sesungguhnya azab-Ku sangat pedih.' Ayat ini adalah jaminan dari Allah bahwa syukur akan mendatangkan tambahan nikmat dan keberkahan yang melimpah. Sebaliknya, mengingkari nikmat akan mendatangkan murka Allah. Janji ini berlaku bagi siapa saja yang mensyukuri nikmat-Nya dengan hati, lisan, dan perbuatan, tanpa terkecuali, dan inilah kunci agar hidup kita senantiasa diliputi keberkahan.",
          "Syukur memiliki tiga wujud yang harus dijalankan bersama-sama. Pertama, syukur dengan hati, yaitu meyakini bahwa semua nikmat berasal dari Allah semata. Kedua, syukur dengan lisan, yaitu memperbanyak ucapan alhamdulillah dan menceritakan nikmat Allah sebagai bentuk pujian. Ketiga, syukur dengan anggota badan, yaitu menggunakan seluruh nikmat untuk ketaatan kepada Allah, bukan untuk kemaksiatan.",
          "Orang yang bersyukur akan merasakan hidupnya selalu cukup dan tenang. Sebaliknya, orang yang kufur nikmat akan selalu merasa kurang dan gelisah meskipun hartanya melimpah. Di bulan Ramadhan ini, nikmat yang paling besar adalah kesempatan beribadah dan menghirup udara segar setiap harinya. Cara mensyukurinya adalah dengan menjaga ibadah hingga akhir bulan. Bersyukur atas nikmat ibadah ini juga menjadi sebab Allah menjaga kita tetap istiqamah hingga akhir bulan Ramadhan.",
          "Marilah kita perbanyak syukur dalam setiap keadaan, baik lapang maupun sempit. Semoga Allah menjadikan kita termasuk hamba yang pandai bersyukur dan menambahkan keberkahan dalam hidup kita. Aamiin. Wassalamu'alaikum warahmatullahi wabarakatuh.",
        ],
      },
      {
        judul: "Kultum Bakda Subuh — Keutamaan Shalat Berjamaah dan Memakmurkan Masjid",
        isi: [
          "Assalamu'alaikum warahmatullahi wabarakatuh. Jamaah subuh yang dimuliakan Allah. Kehadiran kita pagi ini di masjid untuk menunaikan shalat subuh berjamaah adalah nikmat yang tidak semua orang mendapatkannya. Inilah bukti cinta kita kepada rumah Allah dan kepada shalat.",
          "Rasulullah shallallahu 'alaihi wa sallam bersabda bahwa shalat berjamaah lebih utama daripada shalat sendirian dengan keutamaan dua puluh tujuh derajat. Hadits ini menunjukkan betapa besar perbedaan nilai antara shalat yang dikerjakan bersama dengan shalat yang dikerjakan sendiri. Semakin banyak jamaah, semakin besar pula keutamaannya di sisi Allah. Beliau juga menjelaskan bahwa setiap langkah kaki menuju masjid akan menghapuskan dosa dan mengangkat derajat orang yang berjalan menuju rumah Allah.",
          "Allah juga berfirman dalam surat At-Taubah ayat 18, 'Sesungguhnya yang memakmurkan masjid Allah hanyalah orang-orang yang beriman kepada Allah dan hari akhir.' Memakmurkan masjid bukan hanya membangun gedungnya, tetapi juga menghidupkannya dengan shalat berjamaah, tadarus, dan kegiatan ibadah lainnya. Orang yang hatinya terpaut dengan masjid dijanjikan naungan Allah di hari kiamat. Di antara tanda keimanan itu adalah rasa rindu untuk hadir ke masjid dan berat rasanya meninggalkannya.",
          "Di bulan Ramadhan, masjid-masjid menjadi pusat ibadah umat. Shalat tarawih berjamaah, tadarus, dan kajian menghiasi malam-malam Ramadhan. Suasana ini hendaknya kita jaga dan kita semarakkan bersama. Semua ini adalah wujud nyata memakmurkan masjid. Maka, jangan sia-siakan kesempatan emas ini untuk menjadi bagian dari orang-orang yang memakmurkan rumah Allah.",
          "Marilah kita jaga keistiqamahan shalat berjamaah di masjid, tidak hanya di bulan Ramadhan tetapi juga di bulan-bulan lainnya. Semoga Allah mencatat langkah kita ke masjid sebagai amal yang menghapus dosa dan mengangkat derajat. Aamiin. Wassalamu'alaikum warahmatullahi wabarakatuh.",
        ],
      },
    ],
    populer: 244,
  },
  {
    slug: "hari-10",
    judul: "Kultum Ramadhan Hari ke-10",
    tanggal: "2027-02-17",
    kategori: "10 Ramadhan 1448 H",
    penulis: "Majelis Tabligh PCM Wedi",
    gambar: "/covers/kultum-10.svg",
    ringkasan: "Bermuhasabah atas 10 hari pertama Ramadhan dan menyongsong fase maghfirah di 10 hari kedua.",
    bagian: [
      {
        judul: "Kultum Tarawih — Muhasabah: Evaluasi 10 Hari Pertama",
        isi: [
          "Assalamu'alaikum warahmatullahi wabarakatuh. Jamaah tarawih yang dirahmati Allah. Malam ini kita telah melewati sepuluh hari pertama bulan Ramadhan. Sepuluh hari yang digambarkan sebagai fase rahmah atau curahan kasih sayang Allah. Sudahkah kita memanfaatkannya dengan sebaik-baiknya? Inilah saatnya kita bermuhasabah.",
          "Allah berfirman dalam surat Al-Hasyr ayat 18, 'Wahai orang-orang yang beriman, bertakwalah kepada Allah dan hendaklah setiap jiwa memperhatikan apa yang telah diperbuatnya untuk hari esok.' Ayat ini mengajak kita untuk senantiasa mengevaluasi diri, terlebih di tengah perjalanan ibadah Ramadhan. Muhasabah bukan untuk berputus asa, melainkan untuk memperbaiki langkah ke depan. Muhasabah yang dilakukan secara rutin akan menjaga kita dari kelalaian, menjadikan ibadah kita semakin berkualitas, dan menumbuhkan rasa malu kepada Allah atas kekurangan yang masih ada.",
          "Umar bin Khattab radhiyallahu 'anhu pernah berkata, 'Hisablah diri kalian sebelum kalian dihisab.' Muhasabah berarti jujur menilai diri sendiri tanpa menutup-nutupi kekurangan. Apakah shalat kita sudah khusyuk, puasa kita sudah terjaga, tilawah kita sudah rutin, dan sedekah kita sudah ikhlas? Pertanyaan-pertanyaan ini perlu kita jawab dengan jujur. Jika masih banyak kekurangan, belum terlambat untuk memperbaiki.",
          "Sepuluh hari pertama adalah masa penyesuaian. Mungkin ada di antara kita yang masih bolong-bolong tarawihnya, masih berat meninggalkan kebiasaan buruk, atau masih lalai dalam tilawah. Hal itu manusiawi, karena tidak mudah berubah dalam sekejap. Jangan berkecil hati. Sisa dua puluh hari ke depan adalah kesempatan emas untuk memperbaiki dan meningkatkan kualitas ibadah kita.",
          "Marilah kita jadikan muhasabah ini sebagai momentum kebangkitan. Semoga Allah mengampuni kekurangan kita dan memberikan kekuatan untuk memaksimalkan sisa Ramadhan dengan amal terbaik. Aamiin. Wassalamu'alaikum warahmatullahi wabarakatuh.",
        ],
      },
      {
        judul: "Kultum Bakda Subuh — Ramadhan Bulan Maghfirah (10 Hari Kedua)",
        isi: [
          "Assalamu'alaikum warahmatullahi wabarakatuh. Jamaah subuh yang dimuliakan Allah. Alhamdulillah, kita telah memasuki sepuluh hari kedua bulan Ramadhan. Para ulama mengisyaratkan bahwa sepuluh hari pertama adalah fase rahmah, sepuluh hari kedua adalah fase maghfirah atau ampunan, dan sepuluh hari terakhir adalah pembebasan dari api neraka.",
          "Fase maghfirah ini adalah saat Allah membuka pintu ampunan seluas-luasnya bagi hamba-hamba-Nya. Siapa pun yang bersungguh-sungguh memohon ampun, niscaya Allah akan mengampuni dosa-dosanya. Karena itu, sepuluh hari kedua ini hendaknya kita jadikan sebagai momen untuk memperbanyak istighfar dan taubat. Jangan sampai kesempatan emas ini berlalu begitu saja.",
          "Allah berfirman dalam surat Az-Zumar ayat 53, 'Wahai hamba-hamba-Ku yang melampaui batas terhadap diri mereka sendiri, janganlah berputus asa dari rahmat Allah. Sesungguhnya Allah mengampuni dosa-dosa semuanya.' Ayat ini memberi harapan besar kepada setiap pendosa. Tidak ada dosa yang terlalu besar bagi ampunan Allah selama hamba itu mau bertaubat dengan sungguh-sungguh. Sikap berputus asa justru lebih berbahaya daripada dosa itu sendiri, karena ia menutup pintu taubat bagi seorang hamba.",
          "Taubat yang benar harus disertai tiga hal. Pertama, menyesali dosa yang telah dilakukan. Kedua, berhenti dari perbuatan dosa tersebut saat itu juga. Ketiga, bertekad kuat untuk tidak mengulanginya lagi di masa mendatang. Selain itu, jika dosa berkaitan dengan hak orang lain, maka hendaklah meminta maaf dan mengembalikan hak tersebut. Dengan begitu, maghfirah Allah akan menyelimuti kita.",
          "Marilah kita sambut sepuluh hari kedua ini dengan hati yang bersih dan harapan yang besar kepada ampunan Allah. Perbanyaklah istighfar di setiap waktu, terutama di sepertiga malam. Semoga Allah menjadikan kita termasuk hamba yang diampuni dosa-dosanya di bulan yang mulia ini. Aamiin. Wassalamu'alaikum warahmatullahi wabarakatuh.",
        ],
      },
    ],
    populer: 237,
  },
  {
    slug: "hari-11",
    judul: "Kultum Ramadhan Hari ke-11",
    tanggal: "2027-02-18",
    kategori: "11 Ramadhan 1448 H",
    penulis: "Majelis Tabligh PCM Wedi",
    gambar: "/covers/kultum-11.svg",
    ringkasan: "Memasuki sepuluh hari kedua, jamaah diajak membuka lembaran baru melalui taubat dan membiasakan istighfar sebagai amalan ringan pembuka ampunan.",
    bagian: [
      {
        judul: "Kultum Tarawih — Taubat: Pintu yang Selalu Terbuka",
        isi: [
          "Assalamu'alaikum warahmatullahi wabarakatuh. Jamaah tarawih yang dimuliakan Allah, alhamdulillah malam ini kita telah memasuki sepuluh hari kedua Ramadhan. Sepuluh hari kedua ini disebut fase maghfirah, fase di mana Allah membuka lebar-lebar pintu ampunan bagi hamba-hamba-Nya. Maka tidak ada tema yang lebih tepat untuk kita renungkan malam ini selain taubat.",
          "Allah berfirman, 'Katakanlah, wahai hamba-hamba-Ku yang melampaui batas terhadap diri mereka sendiri, janganlah kamu berputus asa dari rahmat Allah. Sesungguhnya Allah mengampuni dosa-dosa semuanya.' Ayat ini turun untuk menghibur setiap hamba yang merasa dosanya terlalu besar. Sebesar apa pun kesalahan kita, seluas langit dan bumi sekalipun, Allah bahkan menyatakan kecintaan-Nya kepada orang-orang yang bertaubat dan menyukai orang-orang yang menyucikan diri. rahmat Allah lebih luas lagi selama kita mau kembali kepada-Nya.",
          "Namun perlu diingat, taubat bukan sekadar mengucap istighfar di lisan. Para ulama menjelaskan bahwa taubat yang benar mencakup tiga hal: menyesali dosa yang telah dilakukan, berhenti dari perbuatan maksiat itu, dan bertekad kuat untuk tidak mengulanginya lagi. Kalau dosa itu berkaitan dengan hak orang lain, maka harus diselesaikan dengan meminta maaf atau mengembalikan haknya.",
          "Ramadhan adalah momentum terbaik untuk bertaubat, karena setan-setan dibelenggu sehingga godaan melemah dan hati lebih mudah condong kepada kebaikan. Jangan pernah menunda taubat dengan alasan masih muda, masih banyak waktu, atau dosa belum terlalu banyak. Taubat justru menjadi tanda keimanan, karena hanya orang beriman yang menyadari kesalahannya dan berani kembali. Kematian tidak pernah menunggu kita siap.",
          "Marilah kita jadikan malam-malam Ramadhan ini sebagai titik balik hidup kita. Semoga Allah menerima taubat kita, menghapus dosa-dosa kita, dan mengembalikan kita kepada-Nya dalam keadaan suci. Wassalamu'alaikum warahmatullahi wabarakatuh.",
        ],
      },
      {
        judul: "Kultum Bakda Subuh — Istighfar: Amalan Ringan Berpahala Besar",
        isi: [
          "Assalamu'alaikum warahmatullahi wabarakatuh. Jamaah subuh yang dirahmati Allah, di antara sekian banyak amalan, ada satu amalan yang sangat ringan di lisan tetapi sangat besar pahalanya di sisi Allah, yaitu istighfar. Hanya dengan mengucap astaghfirullahal 'azhim, seorang hamba bisa meraih ampunan dan keberkahan yang tidak disangka-sangka.",
          "Rasulullah shallallahu 'alaihi wa sallam bersabda bahwa barangsiapa senantiasa beristighfar, niscaya Allah menjadikan baginya jalan keluar dari setiap kesempitan, kelapangan dari setiap kesusahan, dan memberinya rezeki dari arah yang tidak diduga-duga. Padahal istighfar hanyalah ucapan singkat, Para ulama menyebutkan bahwa istighfar juga menjadi sebab datangnya pertolongan Allah di saat menghadapi masalah yang berat. tetapi janji balasannya demikian besar.",
          "Rasulullah sendiri adalah teladan terbaik dalam beristighfar. Beliau yang sudah dijamin diampuni dosanya yang lalu maupun yang akan datang, tetap beristighfar lebih dari tujuh puluh kali dalam sehari. Jika manusia semulia Rasulullah saja tidak pernah berhenti beristighfar, apalagi kita yang penuh dengan dosa dan kekhilafan.",
          "Dalam Al-Qur'an, Nabi Nuh mengajak kaumnya untuk beristighfar, dan beliau menjanjikan bahwa istighfar akan mendatangkan hujan yang lebat, memperbanyak harta dan anak, serta menghadirkan kebun dan sungai. Ini menunjukkan bahwa istighfar bukan hanya menghapus dosa, tetapi juga Semakin sering kita beristighfar, semakin terbuka pula pintu-pintu kebaikan, bagai air hujan yang menyuburkan tanah yang kering. membuka pintu-pintu rezeki dan keberkahan hidup.",
          "Di bulan Ramadhan yang penuh maghfirah ini, mari kita biasakan lisan kita selalu basah dengan istighfar, di sela menunggu berbuka, seusai shalat, atau kapan pun. Semoga Allah mengampuni dosa kita, melapangkan rezeki kita, dan menutup bulan suci ini dengan husnul khatimah. Wassalamu'alaikum warahmatullahi wabarakatuh.",
        ],
      },
    ],
    populer: 230,
  },
  {
    slug: "hari-12",
    judul: "Kultum Ramadhan Hari ke-12",
    tanggal: "2027-02-19",
    kategori: "12 Ramadhan 1448 H",
    penulis: "Majelis Tabligh PCM Wedi",
    gambar: "/covers/kultum-12.svg",
    ringkasan: "Jamaah diajak memaknai keutamaan menghidupkan malam Ramadhan dengan tarawih penuh dan menjaga silaturahmi sebagai ibadah sosial pembuka keberkahan.",
    bagian: [
      {
        judul: "Kultum Tarawih — Keutamaan Qiyamul Lail (Tarawih Penuh)",
        isi: [
          "Assalamu'alaikum warahmatullahi wabarakatuh. Jamaah tarawih yang berbahagia, alhamdulillah malam ini kita kembali dipertemukan Allah dalam shalat tarawih berjamaah. Malam ini mari kita renungkan bersama keutamaan menghidupkan malam Ramadhan dengan qiyamul lail, shalat malam yang sedang kita lakukan ini.",
          "Rasulullah shallallahu 'alaihi wa sallam bersabda, 'Barangsiapa menghidupkan malam Ramadhan karena iman dan mengharap pahala dari Allah, niscaya diampuni dosa-dosanya yang telah lalu.' Perhatikan dua syaratnya: karena iman dan mengharap pahala. Artinya tarawih harus dikerjakan dengan hati yang yakin dan niat yang ikhlas, bukan sekadar ikut-ikutan atau menggugurkan kewajiban.",
          "Allah juga memerintahkan Nabi-Nya untuk bangun pada sebagian malam dan bertahajud sebagai ibadah tambahan. Para ulama menjelaskan bahwa shalat malam adalah kebiasaan orang-orang saleh dan pintu kemuliaan. Di keheningan malam, ketika orang lain terlelap, seorang hamba Shalat malam juga menjadi sebab diangkatnya derajat seseorang di sisi Allah dan di hadapan sesama. bermunajat kepada Tuhannya dengan khusyuk tanpa gangguan.",
          "Qiyamul lail melatih kesungguhan dan keikhlasan, karena dilakukan di waktu yang tidak dilihat banyak orang. Ia juga menjadi bukti cinta kita kepada Allah. Rasa lelah dan kantuk yang kita lawan untuk berdiri di malam hari adalah tanda iman yang hidup, dan Allah menggantinya dengan Orang yang terbiasa bangun di keheningan malam akan merasakan manisnya iman yang sulit dilukiskan dengan kata-kata. ketenangan hati serta ampunan dosa.",
          "Maka mari kita sempurnakan tarawih kita hingga selesai dan menutupnya dengan shalat witir. Jangan tinggalkan di tengah jalan kecuali ada uzur. Semoga Allah mencatat kita sebagai orang-orang yang menghidupkan malam Ramadhan dan mengampuni dosa-dosa kita. Wassalamu'alaikum warahmatullahi wabarakatuh.",
        ],
      },
      {
        judul: "Kultum Bakda Subuh — Menjaga Silaturahmi di Bulan Suci",
        isi: [
          "Assalamu'alaikum warahmatullahi wabarakatuh. Jamaah subuh yang dimuliakan Allah, Ramadhan bukan hanya bulan memperbaiki hubungan kita dengan Allah, tetapi juga bulan mempererat hubungan kita dengan sesama manusia. Salah satu amal yang sangat ditekankan dan pahalanya berlipat di bulan ini Menjaga silaturahmi bahkan termasuk tanda kesempurnaan iman seorang muslim. adalah menyambung tali silaturahmi.",
          "Rasulullah shallallahu 'alaihi wa sallam bersabda bahwa barangsiapa ingin diluaskan rezekinya dan dipanjangkan umurnya, hendaklah ia menyambung silaturahmi. Bayangkan, dua keinginan besar manusia, rezeki lapang dan umur panjang, ternyata kuncinya ada pada amal sosial yang sederhana ini.",
          "Allah berfirman agar kita bertakwa kepada-Nya dan memelihara hubungan kekeluargaan. Perintah ini menunjukkan bahwa silaturahmi menempati kedudukan penting dalam Islam. Silaturahmi bukan sekadar basa-basi, tetapi menjaga ikatan kasih sayang dengan keluarga, kerabat, Dengan silaturahmi, hati menjadi lapang, rezeki terasa cukup, dan hidup terasa lebih berkah. tetangga, dan sesama muslim.",
          "Ramadhan memberi banyak sarana untuk menyambung silaturahmi: berbuka puasa bersama, saling berbagi takjil dan makanan, menjenguk yang sakit, atau sekadar menelpon kerabat yang sudah lama tidak dihubungi. Ampunan Allah di bulan ini juga berkaitan erat dengan keharmonisan kita dengan sesama, karena saling memaafkan adalah Rasulullah juga memberi peringatan keras bahwa pemutus silaturahmi tidak akan masuk surga. pintu besar menuju maghfirah.",
          "Mulailah hari ini dengan menghubungi saudara, tetangga, atau kerabat yang selama ini renggang. Maafkan yang pernah menyakiti dan mohonlah maaf atas kesalahan kita. Semoga Allah menjadikan Ramadhan ini perekat persaudaraan, melapangkan rezeki, dan memanjangkan umur kita dalam ketaatan. Wassalamu'alaikum warahmatullahi wabarakatuh.",
        ],
      },
    ],
    populer: 223,
  },
  {
    slug: "hari-13",
    judul: "Kultum Ramadhan Hari ke-13",
    tanggal: "2027-02-20",
    kategori: "13 Ramadhan 1448 H",
    penulis: "Majelis Tabligh PCM Wedi",
    gambar: "/covers/kultum-13.svg",
    ringkasan: "Mengambil teladan kedermawanan Rasulullah di bulan Ramadhan dan menegaskan keutamaan berbakti kepada kedua orang tua sebagai amal mulia.",
    bagian: [
      {
        judul: "Kultum Tarawih — Kisah Teladan: Kedermawanan Rasulullah SAW di Ramadhan",
        isi: [
          "Assalamu'alaikum warahmatullahi wabarakatuh. Jamaah tarawih yang dirahmati Allah, malam ini kita akan mengambil teladan dari sosok terbaik sepanjang masa, Rasulullah shallallahu 'alaihi wa sallam. Beliau adalah manusia yang paling dermawan, dan kedermawanan beliau mencapai puncaknya di bulan Ramadhan.",
          "Ibnu Abbas menuturkan bahwa Rasulullah adalah orang yang paling dermawan, dan beliau lebih dermawan lagi di bulan Ramadhan ketika ditemui Malaikat Jibril. Jibril menemui beliau setiap malam untuk bertadarus Al-Qur'an. Ketika Jibril menemui beliau, beliau menjadi lebih dermawan daripada angin yang berhembus membawa kebaikan.",
          "Kedermawanan Rasulullah bukan karena beliau kaya raya, tetapi karena hatinya yang luas dan keyakinannya yang kokoh akan balasan Allah. Diriwayatkan bahwa beliau tidak pernah menolak orang yang meminta, bahkan tidak pernah menjawab 'tidak' ketika diminta sesuatu. Beliau lebih mengutamakan kebutuhan orang lain Beliau pun dikenal memuliakan tamu dan tetangga, meskipun di rumahnya terkadang tidak ada makanan. daripada kebutuhan dirinya sendiri.",
          "Di bulan maghfirah ini, mari kita meneladani kedermawanan beliau. Sedekah di bulan Ramadhan pahalanya berlipat ganda, dan sedekah tidak akan mengurangi harta, justru menambah keberkahan. Tidak harus besar, karena memberi seteguk air untuk berbuka atau sebutir kurma pun Sedekah di bulan Ramadhan dilipatgandakan pahalanya, dan Allah sendiri yang menjanjikan balasannya. bernilai besar di sisi Allah.",
          "Jangan menunggu kaya untuk bersedekah, sebab sedekah justru membuka pintu rezeki. Mulailah dari yang paling dekat dan paling mudah. Semoga Allah menjadikan kita hamba yang gemar berbagi dan mengumpulkan kita kelak bersama Rasulullah yang paling dermawan. Wassalamu'alaikum warahmatullahi wabarakatuh.",
        ],
      },
      {
        judul: "Kultum Bakda Subuh — Berbakti kepada Kedua Orang Tua",
        isi: [
          "Assalamu'alaikum warahmatullahi wabarakatuh. Jamaah subuh yang berbahagia, di antara amal yang paling dicintai Allah dan paling besar pahalanya adalah berbakti kepada kedua orang tua. Di bulan Ramadhan yang penuh berkah ini, mari kita tingkatkan bakti kita kepada ayah dan ibu yang telah merawat dan membesarkan kita.",
          "Allah berfirman, 'Dan Tuhanmu telah memerintahkan agar kamu jangan menyembah selain Dia, dan hendaklah berbuat baik kepada kedua orang tua.' Perhatikan, perintah berbakti kepada orang tua disebutkan langsung setelah perintah beribadah kepada Allah. Ini menandakan betapa agung kedudukan kedua orang tua dalam Islam.",
          "Rasulullah shallallahu 'alaihi wa sallam mengingatkan bahwa ridha Allah terletak pada ridha orang tua, dan murka Allah terletak pada murka orang tua. Seorang sahabat bahkan bertanya tentang amal yang paling dicintai Allah, dan jawabannya adalah shalat pada waktunya, kemudian berbakti kepada kedua orang tua.",
          "Bakti kepada orang tua bisa berupa tutur kata yang lembut, tidak membentak, meringankan beban mereka, dan mendoakan mereka. Di Ramadhan ini, kita bisa menyiapkan sahur dan berbuka untuk mereka, menemani mereka shalat tarawih, atau sekadar duduk mendengarkan cerita mereka. Bagi yang orang tuanya telah tiada, doa dan sedekah atas nama mereka adalah Mendoakan kedua orang tua juga termasuk bakti yang diperintahkan, baik saat mereka masih hidup maupun sudah tiada. amal yang pahalanya terus mengalir.",
          "Ingatlah, berbakti bukan hanya saat mereka sehat dan mampu. Saat mereka lanjut usia dan membutuhkan perhatian, di situlah Allah bahkan melarang kita berkata 'ah' kepada orang tua, apalagi bersikap kasar atau membentak. pintu surga terbuka lebar bagi kita. Semoga Allah merahmati kedua orang tua kita, mengampuni dosa mereka, dan menjadikan kita anak-anak yang berbakti. Wassalamu'alaikum warahmatullahi wabarakatuh.",
        ],
      },
    ],
    populer: 216,
  },
  {
    slug: "hari-14",
    judul: "Kultum Ramadhan Hari ke-14",
    tanggal: "2027-02-21",
    kategori: "14 Ramadhan 1448 H",
    penulis: "Majelis Tabligh PCM Wedi",
    gambar: "/covers/kultum-14.svg",
    ringkasan: "Memahami zakat sebagai hak orang lain dalam harta kita dan melatih qana'ah agar hidup cukup dan tenang dengan ridha Allah.",
    bagian: [
      {
        judul: "Kultum Tarawih — Zakat: Hak Orang Lain dalam Harta Kita",
        isi: [
          "Assalamu'alaikum warahmatullahi wabarakatuh. Jamaah tarawih yang dimuliakan Allah, Ramadhan adalah bulan yang identik dengan berbagi, dan salah satu puncaknya adalah menunaikan zakat. Malam ini mari kita pahami bahwa dalam harta yang kita miliki, ada hak orang lain yang wajib kita tunaikan.",
          "Allah berfirman, 'Ambillah zakat dari harta mereka, yang dengan zakat itu kamu membersihkan dan menyucikan mereka.' Zakat bukan sekadar kewajiban tahunan, melainkan sarana Allah untuk membersihkan harta dan menyucikan jiwa dari sifat kikir serta cinta dunia yang berlebihan. Harta yang dizakati tidak akan berkurang, justru bertambah berkahnya.",
          "Ramadhan dan zakat adalah dua ibadah yang saling melengkapi. Puasa membersihkan jiwa dari dalam, sedangkan zakat membersihkan harta dari luar. Tidak heran banyak umat Islam memilih menunaikan zakat di bulan suci ini, karena pahalanya berlipat ganda dan Banyak orang menunda zakat karena merasa hartanya belum banyak, padahal zakat justru menjadi sebab keberkahan dan perkembangan harta. perhitungan haul-nya mudah diingat.",
          "Zakat juga adalah wujud keadilan sosial yang diajarkan Islam. Allah telah menentukan golongan-golongan yang berhak menerima zakat, di antaranya fakir, miskin, dan orang-orang yang berjuang di jalan Allah. Dengan zakat, harta tidak hanya berputar di kalangan orang kaya, tetapi mengalir kepada mereka yang membutuhkan, sehingga jurang antara yang kaya dan yang miskin Dengan menunaikan zakat, kita ikut meringankan beban saudara-saudara kita yang sedang kekurangan. dapat dijembatani.",
          "Marilah kita tunaikan zakat dengan ikhlas dan perhitungan yang benar, serta menyegerakannya di bulan yang penuh berkah ini. Semoga Allah menerima zakat kita, menyucikan harta dan jiwa kita, serta melapangkan rezeki kita. Wassalamu'alaikum warahmatullahi wabarakatuh.",
        ],
      },
      {
        judul: "Kultum Bakda Subuh — Qana'ah: Hidup Cukup dengan Ridha Allah",
        isi: [
          "Assalamu'alaikum warahmatullahi wabarakatuh. Jamaah subuh yang dirahmati Allah, di tengah gemerlap dunia yang terus menawarkan keinginan baru, Ramadhan mengajarkan kita sebuah sikap hati yang mulia, yaitu qana'ah. Qana'ah adalah merasa cukup atas apa yang Allah berikan dan ridha terhadap pembagian rezeki dari-Nya.",
          "Rasulullah shallallahu 'alaihi wa sallam bersabda bahwa kekayaan bukanlah karena banyaknya harta, tetapi kekayaan yang sejati adalah kaya hati. Orang yang qana'ah tidak akan pernah merasa miskin, karena hatinya selalu bersyukur atas apa pun yang dimiliki. Sebaliknya, orang yang tamak tidak akan pernah merasa cukup walau hartanya sudah melimpah.",
          "Allah berfirman, 'Sesungguhnya jika kamu bersyukur, niscaya Aku akan menambah nikmat kepadamu.' Qana'ah bukan berarti malas berusaha atau menolak rezeki yang halal. Kita tetap wajib bekerja dan berikhtiar, tetapi hasil akhirnya kita serahkan kepada Allah dengan penuh syukur dan penerimaan. Dengan begitu, Ketika hati qana'ah, kita tidak akan iri pada milik orang lain dan tidak mudah tergoda gaya hidup yang berlebihan. hati menjadi tenang dan hidup terasa ringan.",
          "Puasa sejatinya melatih kita menjadi pribadi yang qana'ah. Selama berpuasa kita menahan diri dari makan dan minum yang halal sekalipun, apalagi dari hal-hal yang tidak halal dan tidak perlu. Latihan ini mengajarkan kita untuk mengendalikan hawa nafsu dan Dari Ramadhan inilah seharusnya lahir pribadi-pribadi yang sederhana dan tidak berlebihan dalam mengejar dunia. tidak mengejar setiap keinginan dunia.",
          "Marilah kita bawa semangat qana'ah ini sepanjang hidup, agar kita menjadi hamba yang kaya hati dan selalu ridha kepada Allah. Semoga Allah mencukupkan kebutuhan kita, menjauhkan kita dari sifat tamak, dan menjadikan kita hamba yang pandai bersyukur. Wassalamu'alaikum warahmatullahi wabarakatuh.",
        ],
      },
    ],
    populer: 209,
  },
  {
    slug: "hari-15",
    judul: "Kultum Ramadhan Hari ke-15",
    tanggal: "2027-02-22",
    kategori: "15 Ramadhan 1448 H",
    penulis: "Majelis Tabligh PCM Wedi",
    gambar: "/covers/kultum-15.svg",
    ringkasan: "Di pertengahan Ramadhan, jamaah diajak bermuhasabah atas paruh pertama dan menjaga istiqamah amal kecil yang terus-menerus.",
    bagian: [
      {
        judul: "Kultum Tarawih — Muhasabah Pertengahan Ramadhan",
        isi: [
          "Assalamu'alaikum warahmatullahi wabarakatuh. Jamaah tarawih yang berbahagia, malam ini kita telah melewati pertengahan Ramadhan. Separuh perjalanan telah kita lalui, dan separuh lagi masih terbentang di depan. Inilah saat yang tepat untuk berhenti sejenak dan mengevaluasi diri, atau dalam bahasa agama kita, bermuhasabah.",
          "Allah berfirman, 'Wahai orang-orang yang beriman, bertakwalah kepada Allah dan hendaklah setiap diri memperhatikan apa yang telah diperbuatnya untuk hari esok.' Umar bin Khattab juga mengingatkan, 'Hisablah dirimu sebelum kamu dihisab, dan timbanglah amalmu sebelum amalmu ditimbang.' Muhasabah bukan untuk menyiksa diri, tetapi untuk memperbaiki arah perjalanan kita.",
          "Mari kita jujur bertanya pada diri sendiri. Sudahkah puasa kita terjaga dari perkataan dan perbuatan yang mengurangi pahala? Sudahkah shalat tarawih menjadi kebiasaan, atau masih sering bolong? Sudahkah tilawah Al-Qur'an kita bertambah dan sedekah kita lancar? Pertanyaan-pertanyaan ini membantu kita melihat Muhasabah juga bisa kita lakukan dengan menghitung berapa banyak waktu yang terbuang untuk hal-hal yang tidak bermanfaat. sejauh mana kita memanfaatkan Ramadhan.",
          "Jika masih banyak yang kurang, jangan berkecil hati. Masih ada paruh kedua yang justru lebih agung, karena di dalamnya tersimpan lailatul qadar, malam yang lebih baik dari seribu bulan. Yang terpenting adalah segera memperbaiki kekurangan mulai malam ini, Ramadhan adalah madrasah, dan muhasabah ini ibarat ujian tengah semester untuk memperbaiki nilai kita di akhir nanti. bukan menunda atau menyerah.",
          "Jangan biarkan paruh kedua Ramadhan berlalu tanpa peningkatan. Perbaiki yang kurang, tambah yang baik, dan jaga yang sudah istiqamah. Semoga Allah menerima amal kita di paruh pertama dan memberi kekuatan untuk menyempurnakan paruh kedua. Wassalamu'alaikum warahmatullahi wabarakatuh.",
        ],
      },
      {
        judul: "Kultum Bakda Subuh — Istiqamah: Amal Kecil yang Terus-Menerus",
        isi: [
          "Assalamu'alaikum warahmatullahi wabarakatuh. Jamaah subuh yang dimuliakan Allah, setelah melewati pertengahan Ramadhan, biasanya godaan untuk kendor mulai terasa. Semangat awal yang membara sering mengendur di tengah jalan. Di sinilah kita perlu mengingat satu kunci keberhasilan ibadah, yaitu istiqamah, menjaga amal secara terus-menerus walau sedikit.",
          "Rasulullah shallallahu 'alaihi wa sallam bersabda bahwa amal yang paling dicintai Allah adalah yang paling kontinu dikerjakan walaupun sedikit. Allah juga memuji orang-orang yang berikrar 'Tuhan kami adalah Allah' kemudian mereka tetap teguh di jalan itu. Istiqamah lebih Allah cintai daripada amal besar yang hanya dilakukan sesaat lalu ditinggalkan.",
          "Amal kecil yang istiqamah contohnya menjaga shalat berjamaah, membaca beberapa ayat Al-Qur'an setiap hari, beristighfar rutin, atau bersedekah meski sedikit. Nilai amal ini bukan pada besar kecilnya, tetapi pada konsistensinya. Setetes air yang terus menetes akan melubangi batu, Kita tidak dituntut sempurna dalam sehari, tetapi dituntut untuk terus melangkah tanpa berhenti. sementara banjir besar justru cepat surut.",
          "Di paruh kedua Ramadhan ini, jangan sampai semangat awal mengendur. Justru di hari-hari yang tersisa inilah nilai ibadah semakin tinggi, karena di dalamnya ada malam-malam ganjil dan lailatul qadar. Pertahankan amal yang sudah kita jalani, Jangan bandingkan amal kita dengan orang lain, tetapi bandingkan hari ini dengan hari kemarin, apakah sudah lebih baik. bahkan tingkatkan sedikit demi sedikit.",
          "Mari kita jaga amal kita dari sekarang, sedikit demi sedikit namun terus-menerus, agar Ramadhan kita berakhir dengan husnul khatimah dan kebiasaan baik ini terus terbawa setelah Ramadhan berlalu. Semoga Allah mengokohkan hati kita di atas keistiqamahan. Wassalamu'alaikum warahmatullahi wabarakatuh.",
        ],
      },
    ],
    populer: 202,
  },
  {
    slug: "hari-16",
    judul: "Kultum Ramadhan Hari ke-16",
    tanggal: "2027-02-23",
    kategori: "16 Ramadhan 1448 H",
    penulis: "Majelis Tabligh PCM Wedi",
    gambar: "/covers/kultum-16.svg",
    ringkasan: "Menyiapkan hati menyambut malam Nuzulul Quran serta meneladani keutamaan ilmu dan menuntut ilmu.",
    bagian: [
      {
        judul: "Kultum Tarawih — Mengenal Nuzulul Quran (Persiapan 17 Ramadhan)",
        isi: [
          "Assalamu'alaikum warahmatullahi wabarakatuh. Alhamdulillah, malam ini kita masih diberi kesempatan bertemu dengan bulan Ramadhan yang penuh berkah. Kita berada di malam keenam belas, dan insya Allah besok malam kita akan memperingati salah satu peristiwa paling agung dalam sejarah Islam, yaitu Nuzulul Quran. Sudah sepatutnya kita menyiapkan hati untuk menyambut malam turunnya Al-Qur'an itu.",
          "Allah Subhanahu wa Ta'ala berfirman bahwa bulan Ramadhan adalah bulan yang di dalamnya diturunkan Al-Qur'an, sebagai petunjuk bagi manusia dan penjelasan-penjelasan mengenai petunjuk itu serta pembeda antara yang hak dan yang batil. Dari ayat ini kita belajar bahwa Ramadhan dan Al-Qur'an adalah dua hal yang tidak bisa dipisahkan. Al-Qur'an turun di bulan ini, dan karena itulah Ramadhan disebut sebagai syahrul Quran, bulan Al-Qur'an.",
          "Apa sebenarnya yang dimaksud dengan Nuzulul Quran? Nuzulul Quran adalah peristiwa turunnya Al-Qur'an dari Lauhul Mahfuzh ke langit dunia, kemudian diturunkan secara berangsur-angsur kepada Nabi Muhammad shallallahu alaihi wa sallam melalui malaikat Jibril. Para ulama menjelaskan bahwa Al-Qur'an pertama kali turun pada malam Lailatul Qadar di bulan Ramadhan. Wahyu pertama yang turun adalah surat Al-Alaq ayat satu sampai lima, yang dimulai dengan perintah iqra, bacalah.",
          "Lalu apa yang bisa kita lakukan untuk menyambut malam Nuzulul Quran? Pertama, perbanyak membaca Al-Qur'an, karena orang yang membaca Al-Qur'an akan mendapat pahala yang berlipat ganda. Kedua, cobalah tadabburi maknanya, jangan hanya dibaca tetapi juga dipahami dan diamalkan. Ketiga, ajak keluarga untuk bersama-sama membaca Al-Qur'an di rumah agar suasana rumah menjadi hidup dan berkah.",
          "Semoga Allah menjadikan kita termasuk orang-orang yang mencintai Al-Qur'an, membacanya, memahami dan mengamalkannya. Mari kita sambut malam Nuzulul Quran dengan hati yang bersih dan semangat yang baru. Wassalamu'alaikum warahmatullahi wabarakatuh.",
        ],
      },
      {
        judul: "Kultum Bakda Subuh — Keutamaan Ilmu dan Menuntut Ilmu",
        isi: [
          "Assalamu'alaikum warahmatullahi wabarakatuh. Alhamdulillah, di pagi yang penuh berkah ini kita masih diberi kesehatan untuk berpuasa dan menunaikan ibadah. Pada kesempatan kultum subuh ini, izinkan saya menyampaikan tentang keutamaan ilmu dan menuntut ilmu.",
          "Rasulullah shallallahu alaihi wa sallam bersabda bahwa menuntut ilmu itu wajib bagi setiap muslim. Hadits yang masyhur ini menegaskan bahwa mencari ilmu bukan sekadar pilihan, melainkan sebuah kewajiban. Baik laki-laki maupun perempuan, tua maupun muda, semuanya diperintahkan untuk terus belajar sepanjang hayat.",
          "Betapa tingginya kedudukan orang yang berilmu. Allah berfirman bahwa Allah akan mengangkat derajat orang-orang yang beriman dan orang-orang yang diberi ilmu beberapa derajat. Ilmu adalah cahaya yang menerangi jalan hidup, sedangkan kebodohan adalah kegelapan yang menjerumuskan. Dengan ilmu, kita bisa beribadah dengan benar, bekerja dengan jujur, dan bermasyarakat dengan baik.",
          "Di bulan Ramadhan ini, menuntut ilmu juga menjadi amal yang sangat dianjurkan. Mengikuti kajian, membaca buku agama, atau mendengarkan ceramah adalah bagian dari menuntut ilmu. Ilmu yang bermanfaat akan terus mengalir pahalanya meskipun pemiliknya sudah tiada, karena ia termasuk amal jariyah.",
          "Marilah kita jadikan bulan Ramadhan ini sebagai madrasah untuk menambah ilmu dan memperbaiki diri. Semoga Allah memberi kita ilmu yang bermanfaat dan hati yang ikhlas untuk mengamalkannya. Wassalamu'alaikum warahmatullahi wabarakatuh.",
        ],
      },
    ],
    populer: 195,
  },
  {
    slug: "hari-17",
    judul: "Kultum Ramadhan Hari ke-17",
    tanggal: "2027-02-24",
    kategori: "17 Ramadhan 1448 H",
    penulis: "Majelis Tabligh PCM Wedi",
    gambar: "/covers/kultum-17.svg",
    ringkasan: "Memperingati malam turunnya Al-Qur'an dan menegaskan Al-Qur'an sebagai pedoman hidup sehari-hari.",
    bagian: [
      {
        judul: "Kultum Tarawih — Nuzulul Quran: Malam Turunnya Al-Qur'an",
        isi: [
          "Assalamu'alaikum warahmatullahi wabarakatuh. Alhamdulillah, malam ini adalah malam yang sangat istimewa, malam ketujuh belas Ramadhan, malam yang diyakini sebagai malam turunnya Al-Qur'an. Pada malam seperti inilah, lebih dari empat belas abad yang lalu, cahaya wahyu pertama kali menyinari bumi.",
          "Al-Qur'an menceritakan bahwa pada malam itu, ketika Nabi Muhammad shallallahu alaihi wa sallam sedang menyendiri di Gua Hira, datanglah malaikat Jibril membawa wahyu pertama. Jibril berkata, iqra, bacalah. Nabi menjawab, aku tidak bisa membaca. Tiga kali Jibril memeluk beliau dan mengulang perintah itu, hingga akhirnya turunlah surat Al-Alaq ayat satu sampai lima. Sejak saat itulah risalah Islam dimulai dan umat manusia dibebaskan dari kegelapan.",
          "Perintah pertama yang Allah turunkan bukanlah perintah shalat atau puasa, melainkan iqra, bacalah. Ini menunjukkan betapa pentingnya membaca dan ilmu pengetahuan dalam Islam. Dengan membaca, manusia belajar mengenal Tuhannya, mengenal alam semesta, dan mengenal dirinya sendiri.",
          "Al-Qur'an diturunkan sebagai petunjuk bagi seluruh manusia. Allah berfirman bahwa Al-Qur'an adalah kitab yang tidak ada keraguan di dalamnya, petunjuk bagi orang-orang yang bertakwa. Maka sudah sepatutnya kita menjadikan Al-Qur'an sebagai teman setia dalam kehidupan sehari-hari.",
          "Mari jadikan malam Nuzulul Quran ini sebagai momentum untuk kembali kepada Al-Qur'an. Semoga kita termasuk orang-orang yang selalu membaca, memahami, dan mengamalkan Al-Qur'an hingga akhir hayat. Wassalamu'alaikum warahmatullahi wabarakatuh.",
        ],
      },
      {
        judul: "Kultum Bakda Subuh — Menjadikan Al-Qur'an Pedoman Hidup",
        isi: [
          "Assalamu'alaikum warahmatullahi wabarakatuh. Alhamdulillah, kita memasuki pagi yang mulia, di hari kita memperingati turunnya Al-Qur'an. Pagi ini izinkan saya mengajak kita semua untuk merenungkan bagaimana menjadikan Al-Qur'an sebagai pedoman hidup.",
          "Al-Qur'an bukan sekadar kitab untuk dibaca pada acara-acara tertentu, tetapi ia adalah pedoman hidup yang mencakup seluruh aspek kehidupan. Di dalamnya terdapat petunjuk tentang akidah, ibadah, akhlak, muamalah, hingga cara membangun keluarga dan masyarakat yang baik. Allah menyebut Al-Qur'an sebagai hudan lin nas, petunjuk bagi seluruh manusia.",
          "Menjadikan Al-Qur'an pedoman berarti menjadikan setiap ayatnya sebagai rujukan dalam mengambil keputusan. Ketika hendak bertindak, kita bertanya apakah perbuatan ini sesuai dengan tuntunan Al-Qur'an atau tidak. Ketika menghadapi masalah, kita mencari jawabannya dalam cahaya Al-Qur'an.",
          "Bagaimana caranya agar Al-Qur'an benar-benar menjadi pedoman? Mulailah dengan membacanya setiap hari meskipun sedikit, pelajari maknanya, dan amalkan dalam kehidupan. Para sahabat dahulu mempelajari Al-Qur'an sepuluh ayat demi sepuluh ayat, mereka tidak berpindah ke ayat berikutnya sebelum memahami dan mengamalkannya.",
          "Semoga Allah menjadikan Al-Qur'an sebagai cahaya dalam hidup kita, penghibur di kala sedih, dan syafaat di hari kiamat. Mari kita mulai hari ini dengan niat yang kuat untuk lebih dekat dengan Al-Qur'an. Wassalamu'alaikum warahmatullahi wabarakatuh.",
        ],
      },
    ],
    populer: 188,
  },
  {
    slug: "hari-18",
    judul: "Kultum Ramadhan Hari ke-18",
    tanggal: "2027-02-25",
    kategori: "18 Ramadhan 1448 H",
    penulis: "Majelis Tabligh PCM Wedi",
    gambar: "/covers/kultum-18.svg",
    ringkasan: "Menggali kekuatan doa sebagai senjata orang beriman dan menyiapkan diri memasuki sepuluh hari terakhir.",
    bagian: [
      {
        judul: "Kultum Tarawih — Doa: Senjata Orang Beriman",
        isi: [
          "Assalamu'alaikum warahmatullahi wabarakatuh. Alhamdulillah, malam ini kita kembali dipertemukan dalam majelis yang penuh berkah. Malam ini saya ingin mengajak kita untuk merenungkan tentang doa, yang disebut oleh Rasulullah sebagai senjata orang beriman.",
          "Rasulullah shallallahu alaihi wa sallam bersabda bahwa doa adalah ibadah, dan dalam riwayat lain disebutkan bahwa doa adalah senjata orang mukmin, tiang agama, serta cahaya langit dan bumi. Doa bukan sekadar permintaan, tetapi ia adalah wujud penghambaan seorang hamba kepada Tuhannya.",
          "Allah sangat mencintai hamba yang berdoa. Allah berfirman, berdoalah kepada-Ku, niscaya akan Kuperkenankan bagimu. Allah juga mengingatkan bahwa siapa yang menyombongkan diri dari berdoa kepada-Nya akan masuk neraka dalam keadaan hina. Karena itu, jangan pernah merasa tidak butuh kepada Allah, sebab kita ini lemah dan selalu membutuhkan-Nya.",
          "Bulan Ramadhan adalah bulan yang sangat mustajab untuk berdoa. Allah menyebutkan ayat tentang doa di tengah-tengah ayat tentang puasa, dan Rasulullah bersabda bahwa doa orang yang berpuasa tidak akan ditolak. Perbanyaklah doa terutama di waktu-waktu mustajab, seperti ketika berbuka puasa, di sepertiga malam terakhir, dan di antara adzan dan iqamah.",
          "Marilah kita perbanyak berdoa untuk diri sendiri, keluarga, dan seluruh kaum muslimin. Semoga Allah mengabulkan doa-doa kita dan menjadikan kita hamba yang selalu bergantung kepada-Nya. Wassalamu'alaikum warahmatullahi wabarakatuh.",
        ],
      },
      {
        judul: "Kultum Bakda Subuh — Persiapan Memasuki 10 Hari Terakhir",
        isi: [
          "Assalamu'alaikum warahmatullahi wabarakatuh. Alhamdulillah, pagi ini kita memasuki hari kedelapan belas Ramadhan. Tanpa terasa, kita semakin mendekati sepuluh hari terakhir yang sangat istimewa.",
          "Sepuluh hari terakhir Ramadhan adalah hari-hari yang paling dicintai oleh Rasulullah shallallahu alaihi wa sallam. Dalam hadits yang masyhur diceritakan bahwa apabila memasuki sepuluh hari terakhir, beliau menghidupkan malamnya, membangunkan keluarganya, dan mengencangkan ikat pinggangnya. Artinya, beliau bersungguh-sungguh dalam beribadah melebihi hari-hari lainnya.",
          "Mengapa sepuluh hari terakhir begitu istimewa? Karena di dalamnya terdapat Lailatul Qadar, malam yang lebih baik daripada seribu bulan. Barangsiapa beribadah pada malam itu dengan penuh keimanan dan mengharap pahala, akan diampuni dosa-dosanya yang telah lalu. Sungguh sebuah hadiah yang luar biasa besar.",
          "Untuk menyambutnya, kita perlu mempersiapkan diri sejak sekarang. Jaga kesehatan dan kondisi fisik agar kuat beribadah di malam hari. Kurangi aktivitas yang tidak penting dan maksimalkan waktu untuk shalat, membaca Al-Qur'an, berdzikir, dan berdoa. Susunlah niat dan target ibadah kita selama sepuluh malam itu.",
          "Semoga Allah mempertemukan kita dengan sepuluh hari terakhir dalam keadaan sehat dan memberi kekuatan untuk menghidupkan malam-malamnya. Mari kita sambut dengan semangat, karena belum tentu tahun depan kita kembali berjumpa dengan Ramadhan. Wassalamu'alaikum warahmatullahi wabarakatuh.",
        ],
      },
    ],
    populer: 181,
  },
  {
    slug: "hari-19",
    judul: "Kultum Ramadhan Hari ke-19",
    tanggal: "2027-02-26",
    kategori: "19 Ramadhan 1448 H",
    penulis: "Majelis Tabligh PCM Wedi",
    gambar: "/covers/kultum-19.svg",
    ringkasan: "Menyambut sepuluh malam terakhir dengan semangat ibadah dan mengenal ibadah i'tikaf sebagai sarana mendekatkan diri.",
    bagian: [
      {
        judul: "Kultum Tarawih — Menyambut 10 Malam Terakhir",
        isi: [
          "Assalamu'alaikum warahmatullahi wabarakatuh. Alhamdulillah, malam ini kita berada di penghujung malam kesembilan belas Ramadhan, dan insya Allah malam-malam terakhir yang penuh keistimewaan sudah di depan mata. Malam ini saya ingin mengajak kita untuk menyambut sepuluh malam terakhir dengan sebaik-baiknya.",
          "Rasulullah shallallahu alaihi wa sallam memberikan teladan yang luar biasa dalam menyambut sepuluh malam terakhir. Diriwayatkan bahwa beliau menghidupkan malam-malamnya dengan ibadah, membangunkan keluarganya untuk ikut beribadah, dan bersungguh-sungguh yang tidak beliau lakukan pada malam-malam lainnya.",
          "Di antara sepuluh malam terakhir, terdapat malam ganjil yang sangat dinantikan, yaitu Lailatul Qadar. Para ulama menganjurkan kita untuk mencarinya pada malam-malam ganjil, yaitu malam kedua puluh satu, dua puluh tiga, dua puluh lima, dua puluh tujuh, dan dua puluh sembilan. Jangan sampai kita termasuk orang yang melewatkan malam-malam berharga ini dalam kelalaian.",
          "Amalan apa yang sebaiknya kita perbanyak? Perbanyak shalat malam, terutama shalat tarawih dan witir dengan khusyuk. Perbanyak membaca Al-Qur'an, berdzikir, beristighfar, dan berdoa dengan doa yang diajarkan Rasulullah, Allahumma innaka afuwwun tuhibbul afwa fa'fu anni, yang artinya ya Allah, sesungguhnya Engkau Maha Pemaaf, Engkau mencintai maaf, maka maafkanlah aku.",
          "Mari kita jadikan sepuluh malam terakhir ini sebagai puncak perjuangan kita di bulan Ramadhan. Semoga Allah mempertemukan kita dengan Lailatul Qadar dan menjadikan kita orang-orang yang diampuni. Wassalamu'alaikum warahmatullahi wabarakatuh.",
        ],
      },
      {
        judul: "Kultum Bakda Subuh — I'tikaf: Berdiam Diri Mendekatkan Diri",
        isi: [
          "Assalamu'alaikum warahmatullahi wabarakatuh. Alhamdulillah, di pagi hari kesembilan belas ini kita masih diberi kesempatan untuk beribadah. Pagi ini izinkan saya menyampaikan tentang i'tikaf, salah satu ibadah istimewa yang dianjurkan di sepuluh hari terakhir Ramadhan.",
          "I'tikaf secara bahasa berarti berdiam diri, yaitu berdiam di masjid dengan niat mendekatkan diri kepada Allah. Ibadah ini memiliki dalil yang kuat, bahkan Allah menyebutkannya dalam Al-Qur'an terkait dengan orang-orang yang beri'tikaf di masjid. Rasulullah shallallahu alaihi wa sallam pun rutin beri'tikaf pada sepuluh hari terakhir Ramadhan setiap tahunnya.",
          "Apa hikmah dari i'tikaf? I'tikaf melatih kita untuk memutuskan diri sejenak dari kesibukan dunia dan memusatkan hati hanya kepada Allah. Dengan berdiam di masjid, kita lebih mudah menjaga shalat berjamaah, memperbanyak membaca Al-Qur'an, berdzikir, dan merenungi diri. I'tikaf adalah momen untuk mengisi kembali energi iman kita.",
          "Bagaimana tata cara i'tikaf? Seseorang berniat berdiam di masjid, memperbanyak amal ibadah, dan tidak keluar kecuali untuk keperluan yang mendesak. Bagi yang tidak bisa beri'tikaf penuh karena pekerjaan atau kewajiban lain, kita tetap bisa menghidupkan malam-malam terakhir dengan ibadah meskipun di rumah.",
          "Semoga Allah memberi kita kemudahan untuk beri'tikaf, walaupun hanya beberapa malam atau beberapa jam. Mari manfaatkan sisa Ramadhan ini sebaik-baiknya, karena belum tentu kita bertemu Ramadhan tahun depan. Wassalamu'alaikum warahmatullahi wabarakatuh.",
        ],
      },
    ],
    populer: 174,
  },
  {
    slug: "hari-20",
    judul: "Kultum Ramadhan Hari ke-20",
    tanggal: "2027-02-27",
    kategori: "20 Ramadhan 1448 H",
    penulis: "Majelis Tabligh PCM Wedi",
    gambar: "/covers/kultum-20.svg",
    ringkasan: "Memahami keutamaan Lailatul Qadar dan merinci amalan-amalan terbaik di sepuluh malam terakhir.",
    bagian: [
      {
        judul: "Kultum Tarawih — Lailatul Qadar: Malam yang Lebih Baik dari Seribu Bulan",
        isi: [
          "Assalamu'alaikum warahmatullahi wabarakatuh. Alhamdulillah, malam ini kita telah memasuki malam kedua puluh, dan mulai malam ini kita berada di wilayah malam-malam yang sangat istimewa. Malam ini izinkan saya mengajak kita merenungkan tentang Lailatul Qadar, malam yang lebih baik dari seribu bulan.",
          "Allah berfirman dalam surat Al-Qadr, sesungguhnya Kami telah menurunkannya pada malam kemuliaan, dan tahukah kamu apakah malam kemuliaan itu, malam kemuliaan itu lebih baik daripada seribu bulan. Bayangkan, satu malam beribadah di malam itu nilainya melebihi ibadah selama delapan puluh tiga tahun lebih. Sungguh anugerah yang tak ternilai bagi umat Nabi Muhammad.",
          "Pada malam itu para malaikat dan malaikat Jibril turun ke bumi dengan izin Tuhannya untuk mengatur segala urusan. Malam itu penuh kesejahteraan sampai terbit fajar. Rasulullah juga bersabda bahwa siapa yang beribadah pada malam Lailatul Qadar dengan iman dan mengharap pahala dari Allah, maka diampuni dosa-dosanya yang telah lalu.",
          "Kapan Lailatul Qadar itu? Rasulullah menganjurkan kita mencarinya pada sepuluh malam terakhir, terutama pada malam-malam ganjil. Hikmah dirahasiakannya waktu Lailatul Qadar adalah agar kita bersungguh-sungguh beribadah di seluruh malam terakhir, bukan hanya di satu malam saja.",
          "Mari jangan sia-siakan malam-malam ini. Perbanyak shalat, membaca Al-Qur'an, berdzikir, dan berdoa memohon ampunan. Semoga Allah mempertemukan kita dengan Lailatul Qadar dan menjadikan kita orang-orang yang meraih kemuliaannya. Wassalamu'alaikum warahmatullahi wabarakatuh.",
        ],
      },
      {
        judul: "Kultum Bakda Subuh — Amalan-Amalan 10 Malam Terakhir",
        isi: [
          "Assalamu'alaikum warahmatullahi wabarakatuh. Alhamdulillah, pagi ini kita memasuki hari kedua puluh Ramadhan, yang berarti sepuluh malam terakhir telah di depan mata. Pagi ini saya ingin mengajak kita untuk menyusun amalan-amalan terbaik selama sepuluh malam terakhir ini.",
          "Amalan pertama adalah menghidupkan malam dengan shalat, baik tarawih, witir, maupun tahajud. Rasulullah shallallahu alaihi wa sallam bersabda bahwa siapa yang shalat malam di bulan Ramadhan karena iman dan mengharap pahala, akan diampuni dosanya yang telah lalu. Usahakan shalat tarawih berjamaah sampai selesai, karena pahalanya seperti shalat semalam penuh.",
          "Amalan kedua adalah memperbanyak membaca Al-Qur'an. Di sepuluh malam terakhir, bacalah Al-Qur'an dengan khusyuk dan tadabburi maknanya. Amalan ketiga adalah memperbanyak dzikir, istighfar, dan shalawat. Dan amalan yang paling utama adalah berdoa, khususnya doa yang diajarkan Rasulullah, Allahumma innaka afuwwun tuhibbul afwa fa'fu anni.",
          "Amalan selanjutnya adalah bersedekah, karena sedekah di bulan Ramadhan pahalanya berlipat ganda, dan memberi makan orang berbuka juga berpahala besar. Jangan lupa i'tikaf di masjid bagi yang mampu, serta membayar zakat fitrah sebagai penyempurna puasa kita.",
          "Marilah kita isi sepuluh malam terakhir ini dengan amal-amal terbaik, karena inilah puncak Ramadhan yang sesungguhnya. Semoga Allah menerima seluruh amal ibadah kita dan menggolongkan kita sebagai hamba-hamba-Nya yang diampuni. Wassalamu'alaikum warahmatullahi wabarakatuh.",
        ],
      },
    ],
    populer: 167,
  },
  {
    slug: "hari-21",
    judul: "Kultum Ramadhan Hari ke-21",
    tanggal: "2027-02-28",
    kategori: "21 Ramadhan 1448 H",
    penulis: "Majelis Tabligh PCM Wedi",
    gambar: "/covers/kultum-21.svg",
    ringkasan: "Malam ini memasuki sepuluh hari terakhir Ramadhan, saatnya menghidupkan malam-malam ganjil untuk meraih Lailatul Qadar dan berharap dibebaskan dari api neraka.",
    bagian: [
      {
        judul: "Kultum Tarawih — Keutamaan Malam-Malam Ganjil",
        isi: [
          "Assalamu'alaikum warahmatullahi wabarakatuh. Segala puji bagi Allah yang telah menyampaikan kita pada sepuluh malam terakhir bulan Ramadhan, malam-malam yang paling dimuliakan sepanjang tahun. Malam ini kita berada di malam kedua puluh satu, dan malam-malam seperti inilah yang sangat dinanti oleh Rasulullah shallallahu 'alaihi wa sallam beserta para sahabatnya. Betapa beruntungnya kita masih diberi kesempatan menghirup malam-malam yang penuh keberkahan ini.",
          "Allah berfirman dalam surah Al-Qadr, 'Sesungguhnya Kami telah menurunkannya pada malam kemuliaan. Dan tahukah kamu apakah malam kemuliaan itu? Malam kemuliaan itu lebih baik daripada seribu bulan.' Seribu bulan setara dengan lebih dari delapan puluh tahun, umur yang sangat panjang. Bayangkan, satu malam beribadah di malam itu bernilai lebih besar daripada ibadah yang dilakukan sepanjang umur manusia biasa. Sungguh anugerah yang tidak ternilai harganya.",
          "Rasulullah shallallahu 'alaihi wa sallam bersabda agar kita mencari Lailatul Qadar pada malam-malam ganjil dari sepuluh hari terakhir Ramadhan. Para ulama menjelaskan bahwa malam ganjil itu bisa jatuh pada malam dua puluh satu, dua puluh tiga, dua puluh lima, dua puluh tujuh, atau dua puluh sembilan. Karena tidak ada satu pun yang mengetahui kepastiannya, maka sebaiknya kita menghidupkan seluruh malam ganjil tersebut tanpa terkecuali.",
          "Di malam-malam ganjil inilah Rasulullah menghidupkan malamnya dengan salat, membaca Al-Qur'an, berzikir, dan memperbanyak doa. Beliau bahkan membangunkan keluarganya untuk ikut beribadah, tidak seperti pada hari-hari biasanya. Maka jangan biarkan malam-malam ganjil ini berlalu begitu saja seperti malam-malam biasa tanpa makna. Jadikan malam ini lebih sibuk daripada siang harinya.",
          "Marilah kita jadikan malam-malam ganjil ini sebagai malam yang paling sibuk untuk beribadah, berdoa, dan memohon ampunan. Semoga Allah mempertemukan kita dengan Lailatul Qadar dan menerima seluruh amal ibadah kita. Wassalamu'alaikum warahmatullahi wabarakatuh.",
        ],
      },
      {
        judul: "Kultum Bakda Subuh — Ramadhan Bulan Pembebasan dari Neraka (10 Hari Ketiga)",
        isi: [
          "Assalamu'alaikum warahmatullahi wabarakatuh. Alhamdulillah, hari ini kita telah memasuki sepuluh hari terakhir Ramadhan. Inilah fase penutup yang paling agung, karena di dalamnya terdapat malam Lailatul Qadar dan janji pembebasan dari api neraka. Betapa ruginya orang yang menyia-nyiakan sisa hari yang sedikit ini.",
          "Di kalangan umat Islam telah masyhur bahwa Ramadhan itu awalnya rahmat, pertengahannya ampunan, dan akhirnya pembebasan dari neraka. Pada sepuluh hari terakhir inilah kita berharap Allah mencatat kita sebagai orang-orang yang dibebaskan dari siksa api neraka. Rasulullah shallallahu 'alaihi wa sallam juga menyampaikan bahwa Allah membebaskan sebagian hamba-Nya dari neraka pada setiap malam di bulan Ramadhan. Maka jangan sampai kita terlewat dari daftar orang-orang yang dibebaskan itu.",
          "Namun makna pembebasan dari neraka bukan berarti kita boleh santai dan merasa aman dari siksa. Justru pembebasan itu adalah anugerah yang harus kita jemput dengan kesungguhan, yaitu memperbanyak taubat, salat malam, sedekah, dan doa di sepuluh hari terakhir ini. Siapa yang ingin selamat dari api neraka, hendaklah ia mendekatkan diri kepada Allah dengan sepenuh hati. Ampunan dan pembebasan itu tidak akan datang kepada orang yang bermalas-malasan.",
          "Maka di sisa hari yang tinggal sedikit ini, janganlah semangat ibadah kita melemah atau kendor. Justru Rasulullah shallallahu 'alaihi wa sallam semakin giat beribadah ketika memasuki sepuluh hari terakhir, melebihi hari-hari sebelumnya. Beliau menghidupkan malamnya dan mengencangkan ikat pinggangnya sebagai tanda kesungguhan yang luar biasa. Seharusnya kita pun meniru teladan beliau ini.",
          "Semoga Allah menjadikan kita termasuk hamba-hamba yang dibebaskan dari api neraka di bulan yang mulia ini. Marilah kita tutup Ramadhan ini dengan sebaik-baik amal sebagai bekal kehidupan yang kekal. Wassalamu'alaikum warahmatullahi wabarakatuh.",
        ],
      },
    ],
    populer: 160,
  },
  {
    slug: "hari-22",
    judul: "Kultum Ramadhan Hari ke-22",
    tanggal: "2027-03-01",
    kategori: "22 Ramadhan 1448 H",
    penulis: "Majelis Tabligh PCM Wedi",
    gambar: "/covers/kultum-22.svg",
    ringkasan: "Malam kedua puluh dua menjadi pengingat untuk menghidupkan malam dengan qiyam dan doa, serta merenungi luasnya rahmat Allah bagi hamba yang bertaubat.",
    bagian: [
      {
        judul: "Kultum Tarawih — Menghidupkan Malam dengan Qiyam dan Doa",
        isi: [
          "Assalamu'alaikum warahmatullahi wabarakatuh. Alhamdulillah kita masih diberi kesempatan menghirup malam-malam Ramadhan yang penuh berkah. Salah satu ibadah paling utama di bulan ini adalah menghidupkan malam dengan qiyam, yaitu salat tarawih, witir, dan berbagai amal malam lainnya. Malam Ramadhan bukanlah malam untuk bermalas-malasan, melainkan malam untuk mendekat kepada Allah. Marilah kita sambut malam yang mulia ini dengan semangat ibadah yang baru.",
          "Rasulullah shallallahu 'alaihi wa sallam bersabda bahwa barangsiapa yang mendirikan salat malam di bulan Ramadhan karena iman dan mengharap pahala, maka diampuni dosa-dosanya yang telah lalu. Inilah kabar gembira bagi siapa saja yang dengan tulus menjaga salat tarawihnya dari awal hingga akhir bulan. Betapa besar ampunan yang disiapkan bagi mereka yang istiqamah dalam qiyam.",
          "Allah juga memuji hamba-hamba-Nya yang sedikit tidur di malam hari, kemudian di akhir malam mereka memohon ampunan kepada-Nya. Malam adalah waktu yang hening, ketika hati lebih mudah khusyuk dan doa lebih terasa dekat dengan Allah. Suasana malam yang sunyi membuat kita lebih fokus untuk merenungi diri dan menghadap Sang Pencipta. Maka jangan jadikan malam hanya untuk tidur semata.",
          "Selain qiyam, doa adalah senjata orang beriman. Allah berfirman, 'Berdoalah kepada-Ku, niscaya akan Kuperkenankan bagimu.' Di sepuluh hari terakhir ini, perbanyaklah doa untuk diri, keluarga, dan seluruh umat, sebab doa di bulan Ramadhan termasuk yang paling mustajab. Jangan pernah meremehkan doa, sebab doa mampu mendatangkan kebaikan yang tidak pernah kita duga sebelumnya.",
          "Semoga Allah menerima qiyam dan doa kita, serta menjadikan kita hamba yang istiqamah menghidupkan malam hingga akhir Ramadhan. Jadikan setiap malam Ramadhan sebagai ladang pahala yang tidak boleh dilewatkan begitu saja. Wassalamu'alaikum warahmatullahi wabarakatuh.",
        ],
      },
      {
        judul: "Kultum Bakda Subuh — Kisah Teladan: Taubat dan Rahmat Allah",
        isi: [
          "Assalamu'alaikum warahmatullahi wabarakatuh. Manusia tidak ada yang luput dari dosa, namun sebaik-baik orang yang berdosa adalah yang segera bertaubat kepada Allah. Hari ini kita merenungkan betapa luasnya rahmat Allah bagi hamba yang mau kembali kepada-Nya. Taubat adalah jalan bagi setiap kita untuk kembali bersih dan dekat dengan Allah. Betapa beruntung hamba yang menyadari kelemahannya lalu kembali kepada Tuhannya.",
          "Allah berfirman, 'Katakanlah, wahai hamba-hamba-Ku yang melampaui batas terhadap diri mereka sendiri, janganlah kamu berputus asa dari rahmat Allah. Sesungguhnya Allah mengampuni dosa-dosa semuanya.' Ayat ini menjadi pelipur bagi siapa pun yang merasa dosanya terlalu besar untuk diampuni. Sebesar apa pun kesalahan kita, rahmat Allah jauh lebih besar darinya.",
          "Dalam sebuah hadis yang masyhur, diceritakan seorang lelaki yang telah membunuh seratus orang kemudian ingin bertaubat. Ia bertanya kepada seorang alim tentang pintu taubat, lalu sang alim menjawab bahwa tidak ada yang menghalangi seseorang untuk bertaubat. Lelaki itu pun berangkat menuju negeri yang baik dan meninggal di tengah perjalanan, namun Allah tetap menerima taubatnya karena kesungguhan niatnya.",
          "Kisah itu mengajarkan bahwa selama nyawa belum sampai di kerongkongan, pintu taubat masih terbuka lebar. Syarat taubat yang diterima adalah menyesali dosa, berhenti dari perbuatan itu, dan bertekad kuat untuk tidak mengulanginya lagi. Ramadhan adalah bulan yang paling tepat untuk memperbarui taubat kita, karena pintu ampunan dibuka selebar-lebarnya. Jangan tunda taubat, sebab kita tidak pernah tahu kapan ajal menjemput.",
          "Maka jangan pernah berputus asa dari rahmat Allah, sebesar apa pun kesalahan kita. Kembalilah kepada Allah hari ini juga, karena Allah Maha Pengampun lagi Maha Penyayang. Semoga Allah mengampuni segala dosa kita dan menerima taubat kita dengan sebaik-baiknya. Wassalamu'alaikum warahmatullahi wabarakatuh.",
        ],
      },
    ],
    populer: 153,
  },
  {
    slug: "hari-23",
    judul: "Kultum Ramadhan Hari ke-23",
    tanggal: "2027-03-02",
    kategori: "23 Ramadhan 1448 H",
    penulis: "Majelis Tabligh PCM Wedi",
    gambar: "/covers/kultum-23.svg",
    ringkasan: "Malam kedua puluh tiga adalah malam ganjil yang diharapkan turunnya Lailatul Qadar, sekaligus pengingat untuk menutup malam dengan salat witir dan menjaga amal dari riya.",
    bagian: [
      {
        judul: "Kultum Tarawih — Keutamaan Witir: Menutup Malam",
        isi: [
          "Assalamu'alaikum warahmatullahi wabarakatuh. Setelah menunaikan salat tarawih, kita ditutup dengan salat witir yang penuh keutamaan. Witir adalah salat penutup yang menjadikan amal malam kita sempurna dan utuh. Malam ini adalah malam kedua puluh tiga, salah satu malam ganjil yang sangat diharapkan turunnya Lailatul Qadar. Dengan witir, ibadah malam kita terasa lengkap dan penuh makna.",
          "Rasulullah shallallahu 'alaihi wa sallam bersabda bahwa sesungguhnya Allah itu witir, yaitu ganjil, dan Dia menyukai yang ganjil. Karena itu beliau mewasiatkan agar kita menjadikan witir sebagai salat terakhir di malam hari, dengan jumlah rakaat ganjil, baik satu, tiga, lima, tujuh, atau seterusnya. Dengan witir, rangkaian ibadah malam kita ditutup dengan bilangan yang dicintai Allah.",
          "Witir bukan sekadar penutup rangkaian tarawih, melainkan ibadah yang sangat dicintai Allah. Para sahabat begitu menjaga witir, baik dalam keadaan safar maupun mukim. Rasulullah sendiri tidak pernah meninggalkan witir, dan beliau mengingatkan agar kita termasuk ahli Al-Qur'an yang menjaga witir. Witir adalah bukti kecintaan kita kepada sunnah Nabi shallallahu 'alaihi wa sallam.",
          "Malam ini kita berada di malam kedua puluh tiga, salah satu malam ganjil yang diharapkan menjadi Lailatul Qadar. Alangkah indahnya jika rangkaian ibadah malam kita ditutup dengan witir yang khusyuk, lengkap dengan doa qunut dan permohonan ampunan di penghujung malam. Rasakanlah ketenangan hati ketika berdiri bermunajat kepada Allah di keheningan malam.",
          "Semoga Allah menjadikan kita hamba yang istiqamah menjaga witir dan memuliakan malam-malam ganjil ini. Marilah kita tutup malam ini dengan sebaik-baik penutup, yaitu witir dan doa. Wassalamu'alaikum warahmatullahi wabarakatuh.",
        ],
      },
      {
        judul: "Kultum Bakda Subuh — Menjaga Amal dari Riya",
        isi: [
          "Assalamu'alaikum warahmatullahi wabarakatuh. Di bulan Ramadhan kita beramal begitu banyak, mulai dari puasa, tarawih, sedekah, hingga membaca Al-Qur'an. Namun ada satu penyakit hati yang dapat merusak semua amal itu, yaitu riya atau ingin dipuji manusia. Penyakit ini halus dan sering tidak kita sadari kehadirannya. Semua amal itu hanya bernilai bila disertai keikhlasan hati.",
          "Rasulullah shallallahu 'alaihi wa sallam bersabda bahwa sesungguhnya amal itu tergantung pada niatnya, dan setiap orang akan mendapatkan sesuai apa yang ia niatkan. Amal yang dikerjakan untuk mencari pujian manusia akan sia-sia di sisi Allah, karena Allah tidak menerima amal yang dicampuri kesyirikan. Tanpa niat yang lurus, amal sebesar apa pun bisa hilang sia-sia.",
          "Allah berfirman bahwa barangsiapa mengharap perjumpaan dengan Tuhannya, hendaklah ia mengerjakan amal saleh dan tidak mempersekutukan sesuatu pun dalam beribadah kepada Tuhannya. Riya disebut sebagai syirik kecil yang tersembunyi, karena pelakunya menampakkan ibadah untuk Allah tetapi hatinya mengharap perhatian dan pujian manusia. Bahayanya sungguh besar walau tampak kecil.",
          "Dalam sebuah hadis masyhur, disebutkan bahwa orang yang pertama kali dihisab pada hari kiamat adalah orang yang berilmu, orang yang berjihad, dan orang yang bersedekah, namun semuanya dilakukan karena riya. Maka mereka justru digiring ke neraka karena tidak ikhlas dalam beramal. Maka jagalah hati dari keinginan dipuji, karena pujian manusia tidak akan pernah menyelamatkan kita.",
          "Maka marilah kita luruskan niat, cukup Allah saja yang kita harapkan balasannya. Ikhlas itu berat, tetapi dengan terus berlatih dan berdoa memohon keikhlasan, insya Allah hati kita akan bersih. Wassalamu'alaikum warahmatullahi wabarakatuh.",
        ],
      },
    ],
    populer: 146,
  },
  {
    slug: "hari-24",
    judul: "Kultum Ramadhan Hari ke-24",
    tanggal: "2027-03-03",
    kategori: "24 Ramadhan 1448 H",
    penulis: "Majelis Tabligh PCM Wedi",
    gambar: "/covers/kultum-24.svg",
    ringkasan: "Ramadhan kian dekat dengan penghujung, saatnya memperbanyak doa kepada Allah yang Maha Dekat, dan mempersiapkan hati menyambut Idul Fitri sebagai momen kembali kepada fitrah.",
    bagian: [
      {
        judul: "Kultum Tarawih — Memperbanyak Doa di Pengujung Ramadhan",
        isi: [
          "Assalamu'alaikum warahmatullahi wabarakatuh. Ramadhan telah berjalan hingga malam kedua puluh empat, dan tidak terasa kita sudah berada di penghujung bulan yang mulia. Di sisa hari yang sedikit ini, perbanyaklah doa, karena doa adalah inti dari ibadah. Momen pengujung Ramadhan adalah saat yang paling berharga untuk memperbanyak munajat. Semakin mendekati penghujung, semakin besar pula kesempatan untuk meraih ampunan dan pahala.",
          "Allah berfirman, 'Apabila hamba-hamba-Ku bertanya kepadamu tentang Aku, maka sesungguhnya Aku dekat. Aku mengabulkan permohonan orang yang berdoa apabila ia memohon kepada-Ku.' Ayat ini menegaskan bahwa Allah tidak pernah jauh dari hamba-Nya, dan doa kita selalu didengar. Allah Maha Mendengar lagi Maha Mengetahui segala yang tersimpan di dalam hati.",
          "Diriwayatkan bahwa Aisyah radhiyallahu 'anha pernah bertanya kepada Rasulullah, doa apa yang sebaiknya dibaca jika menjumpai Lailatul Qadar. Beliau mengajarkan doa yang artinya, 'Ya Allah, sesungguhnya Engkau Maha Pemaaf, Engkau menyukai maaf, maka maafkanlah aku.' Doa ini singkat namun sangat agung. Amalkanlah doa ini berulang-ulang, karena inilah bekal terbaik di malam-malam yang tersisa.",
          "Di pengujung Ramadhan inilah kita dianjurkan untuk banyak memohon ampunan, meminta kebaikan dunia dan akhirat, serta mendoakan keluarga, guru, dan seluruh umat Islam. Jangan sia-siakan waktu-waktu mustajab seperti saat berbuka, sepertiga malam, dan ketika sujud. Doa yang tulus dari hati akan menguatkan hubungan kita dengan Allah dan menenangkan jiwa.",
          "Semoga Allah mengabulkan segala doa kita dan menjadikan sisa Ramadhan ini penuh dengan keberkahan. Marilah kita tutup bulan ini dengan memperbanyak permohonan kepada Allah, Sang Maha Pemberi. Wassalamu'alaikum warahmatullahi wabarakatuh.",
        ],
      },
      {
        judul: "Kultum Bakda Subuh — Menyambut Idul Fitri: Kembali ke Fitrah",
        isi: [
          "Assalamu'alaikum warahmatullahi wabarakatuh. Sebentar lagi Ramadhan akan meninggalkan kita, dan kita akan menyambut hari kemenangan, yaitu Idul Fitri. Idul Fitri bukan sekadar hari libur dan bermaaf-maafan, tetapi momen kembalinya manusia kepada kesucian fitrahnya. Mari kita renungkan makna hari raya yang sebenarnya, bukan sekadar pesta dan pakaian baru.",
          "Rasulullah shallallahu 'alaihi wa sallam bersabda bahwa setiap anak dilahirkan dalam keadaan fitrah, yaitu suci dan bersih. Ramadhan yang kita lalui sebulan penuh adalah proses untuk mengembalikan kesucian itu, membersihkan hati dari dosa, dendam, dan sifat-sifat buruk lainnya. Puasa melatih kita untuk kembali kepada keadaan suci seperti saat pertama kali dilahirkan.",
          "Idul Fitri berarti kembali kepada kesucian, kembali seperti bayi yang baru lahir tanpa dosa. Tentu harapannya, puasa dan amal kita diterima Allah sehingga dosa-dosa kita diampuni. Rasulullah juga mengajarkan kita untuk saling memaafkan dan menyambung silaturahmi pada hari yang fitri ini. Hati yang bersih akan melahirkan sikap rendah hati dan kasih sayang kepada sesama.",
          "Maka marilah kita sambut Idul Fitri dengan hati yang bersih. Mulailah dengan saling memaafkan, menahan diri dari mencela, dan membuang rasa benci terhadap sesama. Kebahagiaan Idul Fitri akan sempurna ketika hati kita bersih dari segala penyakit hati. Sebelum hari raya tiba, selesaikan segala urusan hati dengan saudara kita.",
          "Semoga Allah menerima seluruh amal ibadah kita di bulan Ramadhan ini dan menjadikan kita benar-benar kembali ke fitrah. Semoga kita dipertemukan kembali dengan Ramadhan di tahun-tahun berikutnya dalam keadaan yang lebih baik. Wassalamu'alaikum warahmatullahi wabarakatuh.",
        ],
      },
    ],
    populer: 139,
  },
  {
    slug: "hari-25",
    judul: "Kultum Ramadhan Hari ke-25",
    tanggal: "2027-03-04",
    kategori: "25 Ramadhan 1448 H",
    penulis: "Majelis Tabligh PCM Wedi",
    gambar: "/covers/kultum-25.svg",
    ringkasan: "Menjelang akhir Ramadhan, kita dituntun menunaikan zakat fitrah sebagai penyuci jiwa dan membersihkan diri lahir batin untuk menyambut hari raya.",
    bagian: [
      {
        judul: "Kultum Tarawih — Zakat Fitrah: Kewajiban dan Hikmahnya",
        isi: [
          "Assalamu'alaikum warahmatullahi wabarakatuh. Menjelang berakhirnya Ramadhan, ada satu kewajiban yang tidak boleh kita lupakan, yaitu zakat fitrah. Zakat fitrah adalah kewajiban setiap muslim, tua maupun muda, laki-laki maupun perempuan, yang memiliki kelebihan makanan pokok untuk dirinya dan keluarganya. Jangan sampai kewajiban ini terlalaikan hanya karena kita sibuk menyiapkan hari raya.",
          "Rasulullah shallallahu 'alaihi wa sallam mewajibkan zakat fitrah sebagai penyuci bagi orang yang berpuasa dari perkataan yang sia-sia dan keji, serta sebagai makanan bagi orang-orang miskin. Artinya, zakat fitrah membersihkan ibadah puasa kita dari kekurangan sekaligus membahagiakan kaum yang membutuhkan. Zakat fitrah menjadikan puasa kita bersih dari noda dan bermanfaat bagi orang lain.",
          "Allah berfirman, 'Ambillah zakat dari sebagian harta mereka, dengan zakat itu kamu membersihkan dan menyucikan mereka.' Zakat fitrah berupa makanan pokok sebesar satu sha, atau dalam timbangan umum sekitar dua setengah kilogram beras, dan ditunaikan sebelum salat Idul Fitri. Membayarnya setelah salat Idul Fitri dianggap tidak sah sebagai zakat fitrah.",
          "Hikmah zakat fitrah sangat besar. Selain menyucikan diri, zakat fitrah menumbuhkan rasa peduli kepada sesama, meratakan kebahagiaan di hari raya, dan mengikis sifat kikir yang bersarang dalam hati. Orang miskin pun dapat merayakan Idul Fitri dengan cukup dan gembira. Dengan zakat fitrah, tidak ada yang terlupakan di hari yang mulia.",
          "Maka segeralah tunaikan zakat fitrah sebelum waktu salat Idul Fitri, dan salurkan kepada yang berhak melalui amil atau panitia zakat yang terpercaya. Semoga Allah menerima zakat kita dan menyempurnakan puasa kita. Wassalamu'alaikum warahmatullahi wabarakatuh.",
        ],
      },
      {
        judul: "Kultum Bakda Subuh — Membersihkan Diri Lahir dan Batin",
        isi: [
          "Assalamu'alaikum warahmatullahi wabarakatuh. Ramadhan adalah bulan penyucian, dan di penghujungnya kita dianjurkan untuk membersihkan diri, baik lahir maupun batin, sebagai persiapan menyambut hari raya yang suci. Kebersihan adalah bagian dari iman dan cermin dari hati yang bersih. Kebersihan lahir dan batin adalah dua sisi yang tidak dapat dipisahkan dalam kehidupan muslim.",
          "Allah berfirman, 'Sesungguhnya beruntunglah orang yang menyucikan jiwa itu, dan sesungguhnya merugilah orang yang mengotorinya.' Ayat ini mengingatkan bahwa keberuntungan sejati bukan pada banyaknya harta, melainkan pada jiwa yang bersih dari dosa dan penyakit hati. Kesucian jiwa inilah yang akan menentukan kebahagiaan kita di dunia dan akhirat.",
          "Membersihkan diri secara lahir adalah mandi, memakai pakaian yang bersih dan wangi, serta menjaga kebersihan badan dan lingkungan sekitar. Sedangkan membersihkan batin adalah bertaubat, memperbanyak istighfar, membuang iri dan dengki, serta saling memaafkan di antara sesama manusia. Jiwa yang kotor akan mengotori pula sikap dan perbuatan kita sehari-hari.",
          "Kedua kebersihan ini saling melengkapi satu sama lain. Tubuh yang bersih menjadi cermin hati yang bersih, dan hati yang bersih akan mendorong kita untuk selalu menjaga kesucian diri. Pada hari raya, kita tampil bersih lahir dan batin, seakan lahir kembali sebagai pribadi yang baru. Mari kita jadikan hari raya sebagai titik awal untuk hidup yang lebih bersih dan bertakwa.",
          "Marilah kita tutup Ramadhan ini dengan membersihkan diri seutuhnya, agar kegembiraan Idul Fitri kita penuh makna dan berkah. Semoga Allah menerima seluruh ibadah kita dan menjadikan kita pribadi yang lebih baik. Wassalamu'alaikum warahmatullahi wabarakatuh.",
        ],
      },
    ],
    populer: 132,
  },
  {
    slug: "hari-26",
    judul: "Kultum Ramadhan Hari ke-26",
    tanggal: "2027-03-05",
    kategori: "26 Ramadhan 1448 H",
    penulis: "Majelis Tabligh PCM Wedi",
    gambar: "/covers/kultum-26.svg",
    ringkasan: "Menyempurnakan ibadah Ramadhan di hari-hari terakhir serta memahami syariat takbiran dan hari raya Idul Fitri.",
    bagian: [
      {
        judul: "Kultum Tarawih — Menyempurnakan Ibadah Ramadhan",
        isi: [
          "Assalamu'alaikum warahmatullahi wabarakatuh. Segala puji bagi Allah yang masih memberi kita kesempatan berada di sepuluh hari terakhir Ramadhan. Shalawat serta salam semoga tercurah kepada junjungan kita Nabi Muhammad shallallahu 'alaihi wa sallam beserta keluarga dan para sahabatnya. Jamaah yang dirahmati Allah, malam ini kita memasuki hari kedua puluh enam, saat kita dituntut untuk menyempurnakan ibadah Ramadhan yang telah berjalan hampir sebulan penuh.",
          "Allah berfirman dalam Al-Qur'an bahwa kita diperintahkan untuk menyempurnakan ibadah kepada-Nya. Ayat yang masyhur tentang puasa mengingatkan agar kita menyempurnakan bilangan puasa dan mengagungkan Allah atas petunjuk yang telah diberikan-Nya. Ibadah yang sempurna bukanlah ibadah yang banyak semata, melainkan ibadah yang dikerjakan dengan ikhlas, sesuai tuntunan, dan dijaga hingga selesai.",
          "Rasulullah shallallahu 'alaihi wa sallam bersabda bahwa amal yang paling dicintai Allah adalah amal yang terus-menerus dikerjakan meskipun sedikit. Beliau juga mengingatkan bahwa sesungguhnya Allah tidak melihat bentuk rupa dan harta kita, melainkan melihat hati dan amal perbuatan kita. Maka menyempurnakan Ramadhan berarti menjaga shalat, puasa, tilawah, dan sedekah tetap istiqamah hingga hari terakhir, bukan justru mengendur di ujungnya.",
          "Di sepuluh hari terakhir inilah letak kunci kesempurnaan ibadah. Rasulullah shallallahu 'alaihi wa sallam semakin bersungguh-sungguh dalam beribadah melebihi hari-hari lainnya, menghidupkan malamnya, dan membangunkan keluarganya. Mari kita meniru beliau dengan menambah kualitas dan kuantitas ibadah, bukan mengendur. Sedikit lagi Ramadhan usai, jangan sampai kita berhenti sebelum mencapai garis akhir.",
          "Semoga Allah menerima seluruh ibadah kita, menyempurnakan kekurangan-kekurangan kita, dan mempertemukan kita kembali dengan Ramadhan tahun berikutnya. Aamiin ya Rabbal 'alamin. Wassalamu'alaikum warahmatullahi wabarakatuh.",
        ],
      },
      {
        judul: "Kultum Bakda Subuh — Takbiran dan Syariat Hari Raya",
        isi: [
          "Assalamu'alaikum warahmatullahi wabarakatuh. Alhamdulillah, kita masih diberi nikmat iman dan Islam untuk menikmati pagi hari kedua puluh enam Ramadhan. Shalawat dan salam semoga senantiasa tercurah kepada Nabi Muhammad shallallahu 'alaihi wa sallam. Jamaah subuh yang berbahagia, sebentar lagi kita akan meninggalkan bulan penuh berkah dan menyambut hari kemenangan.",
          "Menjelang hari raya, Allah memerintahkan kita untuk mengagungkan-Nya dengan bertakbir. Dalam ayat tentang menyempurnakan puasa, Allah berfirman agar kita menyempurnakan bilangan puasa dan mengagungkan Allah atas petunjuk yang telah diberikan-Nya. Takbir adalah wujud syukur seorang hamba yang telah menyelesaikan ibadah sebulan penuh dengan harapan besar akan ampunan-Nya.",
          "Rasulullah shallallahu 'alaihi wa sallam mencontohkan malam takbiran dengan memperbanyak takbir, tahmid, dan tahlil. Beliau juga mengajarkan bahwa hari raya adalah hari untuk makan, minum, dan berbahagia setelah menunaikan kewajiban puasa. Namun kegembiraan ini tetap harus berada dalam koridor syariat, bukan berlebihan apalagi jatuh kepada kemaksiatan.",
          "Sebelum shalat Idul Fitri, kita disunnahkan mandi, memakai pakaian terbaik, memakai wewangian, dan makan terlebih dahulu sebelum berangkat. Lalu kita berjalan menuju tempat shalat sambil bertakbir dan menunaikan shalat Id berjamaah dengan khusyuk. Setelah itu barulah kita saling bermaaf-maafan dan mempererat silaturahmi dengan keluarga serta tetangga.",
          "Marilah kita sambut hari raya dengan hati yang bersih dan niat yang ikhlas. Semoga Allah menerima amal ibadah kita dan menjadikan kita termasuk orang-orang yang kembali kepada fitrah. Aamiin ya Rabbal 'alamin. Wassalamu'alaikum warahmatullahi wabarakatuh.",
        ],
      },
    ],
    populer: 125,
  },
  {
    slug: "hari-27",
    judul: "Kultum Ramadhan Hari ke-27",
    tanggal: "2027-03-06",
    kategori: "27 Ramadhan 1448 H",
    penulis: "Majelis Tabligh PCM Wedi",
    gambar: "/covers/kultum-27.svg",
    ringkasan: "Menghidupkan malam ke-27 dengan harapan Lailatul Qadar serta memperbanyak istighfar di penghujung Ramadhan.",
    bagian: [
      {
        judul: "Kultum Tarawih — Malam 27: Harapan Lailatul Qadar",
        isi: [
          "Assalamu'alaikum warahmatullahi wabarakatuh. Alhamdulillah, malam ini kita berjumpa kembali di malam kedua puluh tujuh Ramadhan. Shalawat serta salam semoga tercurah kepada Rasulullah shallallahu 'alaihi wa sallam. Jamaah yang dimuliakan Allah, malam-malam ganjil di sepuluh hari terakhir adalah malam yang paling dinanti, karena di dalamnya ada harapan besar untuk bertemu Lailatul Qadar.",
          "Allah berfirman dalam surat Al-Qadr bahwa malam Lailatul Qadar itu lebih baik daripada seribu bulan. Pada malam itu para malaikat dan Jibril turun dengan izin Tuhannya untuk mengatur segala urusan. Malam itu penuh kesejahteraan sampai terbit fajar. Sungguh beruntung siapa saja yang menghidupkannya dengan ibadah dan doa.",
          "Rasulullah shallallahu 'alaihi wa sallam memerintahkan kita untuk mencari Lailatul Qadar pada malam-malam ganjil di sepuluh hari terakhir Ramadhan. Beliau juga mengajarkan sebuah doa yang masyhur, yaitu memohon kepada Allah Yang Maha Pengampun lagi Maha Mulia yang mencintai ampunan agar mengampuni kita. Inilah doa terbaik yang dianjurkan untuk diperbanyak di malam-malam ini.",
          "Kita tidak pernah tahu malam mana yang menjadi Lailatul Qadar. Justru di situlah hikmahnya, agar kita bersungguh-sungguh di setiap malam ganjil, bukan hanya pada malam dua puluh tujuh saja. Perbanyaklah shalat malam, tilawah Al-Qur'an, dzikir, istighfar, dan doa. Jangan biarkan satu malam pun berlalu sia-sia di hari-hari terakhir yang sangat berharga ini.",
          "Semoga malam ini menjadi malam Lailatul Qadar bagi kita semua dan semoga Allah mengampuni dosa-dosa kita yang telah lalu. Aamiin ya Rabbal 'alamin. Wassalamu'alaikum warahmatullahi wabarakatuh.",
        ],
      },
      {
        judul: "Kultum Bakda Subuh — Memperbanyak Istighfar di Penghujung",
        isi: [
          "Assalamu'alaikum warahmatullahi wabarakatuh. Alhamdulillah, pagi ini kita masih diberi kesempatan menikmati udara segar di penghujung Ramadhan. Shalawat dan salam semoga tercurah kepada Nabi Muhammad shallallahu 'alaihi wa sallam. Jamaah subuh yang dirahmati Allah, semakin dekat kita dengan akhir Ramadhan, semakin besar harapan kita akan ampunan Allah, dan salah satu kuncinya adalah istighfar.",
          "Allah berfirman bahwa barang siapa mengerjakan kejelekan atau menzalimi dirinya sendiri lalu memohon ampun kepada Allah, niscaya ia akan mendapati Allah Maha Pengampun lagi Maha Penyayang. Ayat ini mengingatkan bahwa pintu ampunan Allah selalu terbuka bagi siapa pun yang mau meminta dengan sungguh-sungguh.",
          "Rasulullah shallallahu 'alaihi wa sallam sendiri, meskipun beliau maksum dan telah dijamin ampunannya, tetap beristighfar lebih dari tujuh puluh kali dalam sehari. Kalau Rasulullah yang sudah dijamin ampunan-Nya saja begitu rajin beristighfar, apalagi kita yang tidak pernah lepas dari dosa dan kesalahan. Istighfar bukan tanda kelemahan, melainkan tanda seorang hamba mengenal Rabb-nya.",
          "Di penghujung Ramadhan ini, perbanyaklah membaca istighfar, baik di waktu sahur, sebelum berbuka, maupun di sela-sela ibadah lainnya. Istighfar akan membersihkan hati, melapangkan rezeki, dan menenangkan jiwa. Sesungguhnya banyak kesulitan yang akan dibukakan jalan keluarnya oleh Allah bagi hamba yang gemar beristighfar.",
          "Mari kita tutup sisa hari-hari Ramadhan dengan lisan yang basah oleh dzikir dan istighfar. Semoga Allah mengampuni seluruh dosa kita dan menerima semua amal ibadah kita. Aamiin ya Rabbal 'alamin. Wassalamu'alaikum warahmatullahi wabarakatuh.",
        ],
      },
    ],
    populer: 118,
  },
  {
    slug: "hari-28",
    judul: "Kultum Ramadhan Hari ke-28",
    tanggal: "2027-03-07",
    kategori: "28 Ramadhan 1448 H",
    penulis: "Majelis Tabligh PCM Wedi",
    gambar: "/covers/kultum-28.svg",
    ringkasan: "Menjaga konsistensi amal sampai akhir Ramadhan serta menyantuni fakir miskin dan berbagi kebahagiaan menjelang hari raya.",
    bagian: [
      {
        judul: "Kultum Tarawih — Menjaga Konsistensi Amal Sampai Akhir",
        isi: [
          "Assalamu'alaikum warahmatullahi wabarakatuh. Alhamdulillah, malam ini kita masih dipertemukan dengan Ramadhan yang kian mendekati ujungnya. Shalawat serta salam semoga tercurah kepada junjungan kita Nabi Muhammad shallallahu 'alaihi wa sallam. Jamaah yang berbahagia, di hari kedua puluh delapan ini kita diingatkan untuk menjaga konsistensi amal sampai akhir.",
          "Allah berfirman agar kita menyembah-Nya sampai datang keyakinan yang tidak bisa ditawar lagi. Ayat ini menegaskan bahwa ibadah tidak mengenal kata berhenti di tengah jalan. Ramadhan memang akan segera usai, tetapi semangat beribadah yang telah tumbuh selama sebulan ini jangan ikut padam bersama berlalunya bulan suci.",
          "Rasulullah shallallahu 'alaihi wa sallam bersabda bahwa amal yang paling dicintai Allah adalah yang paling konsisten meskipun sedikit. Beliau juga mengingatkan agar kita menyelesaikan apa yang telah kita mulai. Konsistensi adalah bukti keikhlasan dan ketulusan hati, bukan sekadar semangat sesaat di awal Ramadhan.",
          "Banyak orang bersemangat di awal Ramadhan, namun kendur di tengah dan kehilangan arah di akhirnya. Justru di hari-hari terakhir inilah ujian yang sesungguhnya. Shalat tarawih, tilawah, sedekah, dan dzikir yang selama ini rutin kita kerjakan hendaknya dipertahankan hingga malam terakhir. Jangan menunda kebaikan dengan alasan lelah atau sibuk menyambut hari raya.",
          "Semoga Allah menguatkan kaki kita untuk terus melangkah di jalan kebaikan dan menjadikan kita hamba yang istiqamah sampai ajal menjemput. Aamiin ya Rabbal 'alamin. Wassalamu'alaikum warahmatullahi wabarakatuh.",
        ],
      },
      {
        judul: "Kultum Bakda Subuh — Menyantuni Fakir Miskin dan Berbagi Kebahagiaan",
        isi: [
          "Assalamu'alaikum warahmatullahi wabarakatuh. Alhamdulillah, di pagi hari kedua puluh delapan ini kita masih diberi kesehatan dan kelapangan. Shalawat dan salam semoga tercurah kepada Nabi Muhammad shallallahu 'alaihi wa sallam. Jamaah subuh yang dimuliakan Allah, menjelang hari raya ada satu amalan yang sangat dianjurkan, yaitu menyantuni fakir miskin dan berbagi kebahagiaan.",
          "Allah berfirman bahwa di dalam harta orang-orang yang berkecukupan terdapat hak bagi orang miskin dan orang yang meminta-minta. Kebaikan dalam berbagi tidak akan mengurangi harta, justru Allah akan menggantinya dengan berlipat ganda. Itulah janji Allah bagi hamba-hamba yang gemar bersedekah.",
          "Di akhir Ramadhan kita diwajibkan menunaikan zakat fitrah sebagai penyempurna puasa. Zakat fitrah berfungsi membersihkan puasa dari perkataan dan perbuatan yang sia-sia sekaligus menjadi makanan bagi orang-orang miskin. Dengan zakat fitrah, kita memastikan tidak ada saudara kita yang kelaparan di hari raya.",
          "Selain zakat fitrah, Rasulullah shallallahu 'alaihi wa sallam mengajarkan kita untuk memperbanyak sedekah di bulan Ramadhan, dan beliau adalah orang yang paling dermawan. Menjelang Idul Fitri, sedekah berupa sembako, pakaian, atau uang untuk fakir miskin akan menghadirkan kebahagiaan tersendiri. Kebahagiaan yang kita bagikan kepada sesama adalah kebahagiaan yang paling membekas di hati.",
          "Mari kita tunaikan zakat fitrah tepat waktu dan sisihkan sebagian rezeki untuk mereka yang membutuhkan. Semoga Allah menjadikan kita hamba yang bermanfaat bagi sesama dan menerima seluruh amal kita. Aamiin ya Rabbal 'alamin. Wassalamu'alaikum warahmatullahi wabarakatuh.",
        ],
      },
    ],
    populer: 111,
  },
  {
    slug: "hari-29",
    judul: "Kultum Ramadhan Hari ke-29",
    tanggal: "2027-03-08",
    kategori: "29 Ramadhan 1448 H",
    penulis: "Majelis Tabligh PCM Wedi",
    gambar: "/covers/kultum-29.svg",
    ringkasan: "Menutup Ramadhan dengan husnul khatimah serta mempererat silaturahmi dan mempersiapkan Idul Fitri.",
    bagian: [
      {
        judul: "Kultum Tarawih — Mengakhiri Ramadhan dengan Husnul Khatimah",
        isi: [
          "Assalamu'alaikum warahmatullahi wabarakatuh. Alhamdulillah, malam ini adalah malam kedua puluh sembilan Ramadhan, malam-malam terakhir yang sangat kita nantikan sekaligus kita rindukan. Shalawat serta salam semoga tercurah kepada Nabi Muhammad shallallahu 'alaihi wa sallam. Jamaah yang dirahmati Allah, setiap amal dinilai dari akhirnya, maka kita berharap Ramadhan ini berakhir dengan husnul khatimah.",
          "Rasulullah shallallahu 'alaihi wa sallam bersabda bahwa sesungguhnya amal perbuatan itu tergantung pada akhirnya. Beliau juga mengingatkan agar kita senantiasa berdoa memohon husnul khatimah. Ramadhan yang kita jalani hampir sebulan ini semoga ditutup dengan amal yang baik, hati yang bersih, dan keikhlasan yang utuh.",
          "Mengakhiri dengan baik bukan berarti berhenti di malam terakhir lalu kembali malas setelahnya. Husnul khatimah berarti menutup dengan amal saleh, memperbanyak istighfar, mempererat silaturahmi, dan menyelesaikan kewajiban seperti zakat fitrah. Pastikan tidak ada satu pun kewajiban yang tertunda sampai lewat dari waktunya.",
          "Malam ini bisa jadi malam terakhir kita bertarawih tahun ini, dan besok bisa jadi hari terakhir kita berpuasa. Karena itu, manfaatkan setiap detik yang tersisa dengan sebaik-baiknya. Perbanyaklah doa, tilawah, dan dzikir, sebab kita tidak pernah tahu apakah tahun depan masih diberi kesempatan berjumpa lagi dengan Ramadhan.",
          "Semoga Allah menutup Ramadhan kita dengan ampunan, ridha, dan keberkahan, serta mempertemukan kita kembali dengan bulan suci ini di tahun-tahun mendatang. Aamiin ya Rabbal 'alamin. Wassalamu'alaikum warahmatullahi wabarakatuh.",
        ],
      },
      {
        judul: "Kultum Bakda Subuh — Silaturahmi dan Persiapan Idul Fitri",
        isi: [
          "Assalamu'alaikum warahmatullahi wabarakatuh. Alhamdulillah, di pagi hari kedua puluh sembilan ini kita masih diberi kekuatan untuk berpuasa. Shalawat dan salam semoga tercurah kepada Nabi Muhammad shallallahu 'alaihi wa sallam. Jamaah subuh yang berbahagia, sebentar lagi Ramadhan akan meninggalkan kita dan Idul Fitri akan segera tiba, maka marilah kita siapkan diri dengan silaturahmi yang baik.",
          "Allah berfirman agar kita bertakwa kepada-Nya dan menjaga tali persaudaraan. Rasulullah shallallahu 'alaihi wa sallam bersabda bahwa siapa yang ingin dilapangkan rezekinya dan dipanjangkan umurnya, maka hendaklah ia menyambung tali silaturahmi. Silaturahmi adalah amalan yang mendatangkan keberkahan dunia dan akhirat.",
          "Menjelang Idul Fitri, silaturahmi dapat dimulai dari hal yang sederhana, seperti meminta maaf kepada orang tua, pasangan, anak, saudara, dan tetangga. Maaf yang tulus akan membersihkan hati dari dendam dan iri hati. Seorang mukmin tidak akan menyimpan permusuhan dalam waktu yang lama, apalagi di hari yang penuh kemenangan ini.",
          "Selain saling memaafkan, persiapkan juga hal-hal yang berkaitan dengan hari raya. Tunaikan zakat fitrah, siapkan pakaian yang bersih dan rapi, serta atur waktu untuk shalat Id dan silaturahmi ke sanak saudara. Yang terpenting, niatkan semua itu sebagai bentuk syukur atas selesainya ibadah puasa sebulan penuh.",
          "Semoga Allah menyatukan hati kita dalam kasih sayang, menghapus segala kesalahan di antara kita, dan menjadikan Idul Fitri ini momen kembali fitrah yang sesungguhnya. Aamiin ya Rabbal 'alamin. Wassalamu'alaikum warahmatullahi wabarakatuh.",
        ],
      },
    ],
    populer: 104,
  },
  {
    slug: "hari-30",
    judul: "Kultum Ramadhan Hari ke-30",
    tanggal: "2027-03-09",
    kategori: "30 Ramadhan 1448 H",
    penulis: "Majelis Tabligh PCM Wedi",
    gambar: "/covers/kultum-30.svg",
    ringkasan: "Merefleksikan ibadah sebulan Ramadhan serta menjaga amal dan istiqamah setelah Ramadhan berakhir.",
    bagian: [
      {
        judul: "Kultum Tarawih — Refleksi Sebulan Ramadhan",
        isi: [
          "Assalamu'alaikum warahmatullahi wabarakatuh. Alhamdulillah, malam ini kita masih diberi kesempatan untuk menyempurnakan Ramadhan hingga hari ketiga puluh. Shalawat serta salam semoga tercurah kepada junjungan kita Nabi Muhammad shallallahu 'alaihi wa sallam. Jamaah yang dimuliakan Allah, malam ini marilah kita sejenak merenung dan merefleksikan perjalanan sebulan penuh Ramadhan yang telah kita lalui.",
          "Allah berfirman bahwa diwajibkan atas kita berpuasa sebagaimana diwajibkan atas umat-umat sebelum kita, agar kita bertakwa. Inilah tujuan utama Ramadhan, melahirkan pribadi yang bertakwa. Maka pertanyaan pentingnya adalah, sudahkah puasa kita membuahkan ketakwaan dalam kehidupan sehari-hari?",
          "Selama sebulan, kita dilatih menahan lapar dan dahaga, menjaga lisan, menundukkan pandangan, memperbanyak tilawah, dan gemar bersedekah. Latihan ini adalah bekal, bukan sekadar rutinitas tahunan. Ramadhan menempa kita menjadi pribadi yang sabar, jujur, dan peduli. Itulah buah yang seharusnya kita petik dan bawa pulang.",
          "Mari kita evaluasi diri dengan jujur. Sudahkah shalat kita lebih khusyuk, bacaan Al-Qur'an kita lebih lancar, dan kepedulian kita lebih nyata? Apa pun hasilnya, jangan berputus asa. Berbaik sangkalah kepada Allah dan perbaiki kekurangan yang masih ada, karena amal yang sedikit namun ikhlas lebih berharga daripada amal yang banyak tanpa hati.",
          "Semoga Ramadhan tahun ini menjadi titik balik kehidupan kita menuju pribadi yang lebih baik dan lebih dekat kepada Allah. Semoga seluruh ibadah kita diterima dan diampuni segala dosa kita. Aamiin ya Rabbal 'alamin. Wassalamu'alaikum warahmatullahi wabarakatuh.",
        ],
      },
      {
        judul: "Kultum Bakda Subuh — Menjaga Amal Setelah Ramadhan (Istiqamah Pasca Ramadhan)",
        isi: [
          "Assalamu'alaikum warahmatullahi wabarakatuh. Alhamdulillah, pagi ini adalah pagi terakhir Ramadhan jika Allah menetapkan bulan ini genap tiga puluh hari. Shalawat dan salam semoga tercurah kepada Nabi Muhammad shallallahu 'alaihi wa sallam. Jamaah subuh yang dirahmati Allah, pertanyaan terpenting setelah Ramadhan usai bukanlah seberapa banyak amal kita selama sebulan, melainkan seberapa kuat kita menjaganya setelah Ramadhan berlalu.",
          "Allah berfirman agar kita menyembah Allah sampai datang keyakinan yang tidak bisa ditawar lagi. Ibadah kepada Allah tidak terbatas pada Ramadhan saja, melainkan sepanjang hayat. Rasulullah shallallahu 'alaihi wa sallam bersabda bahwa amal yang paling dicintai Allah adalah yang terus-menerus dikerjakan meskipun sedikit.",
          "Ramadhan telah melatih kita bangun malam, membaca Al-Qur'an, bersedekah, dan menahan diri. Jangan biarkan kebiasaan baik itu hilang begitu saja. Pertahankan puasa sunnah, jaga shalat berjamaah, lanjutkan tilawah walau beberapa ayat setiap hari, dan biasakan bersedekah sekecil apa pun. Inilah makna istiqamah yang sesungguhnya.",
          "Tanda diterimanya amal Ramadhan adalah berlanjutnya kebaikan di bulan-bulan berikutnya. Jika setelah Ramadhan kita tetap rajin beribadah, itu pertanda Ramadhan kita membekas. Sebaliknya, jika kita langsung kembali malas, patutlah kita khawatir dan segera berbenah. Jadikan bulan Syawal dan bulan-bulan setelahnya sebagai kelanjutan, bukan akhir.",
          "Marilah kita bertekad menjaga semangat Ramadhan sepanjang tahun hingga kita dipertemukan kembali dengan Ramadhan berikutnya. Semoga Allah menerima amal kita dan menguatkan hati kita di atas keistiqamahan. Aamiin ya Rabbal 'alamin. Wassalamu'alaikum warahmatullahi wabarakatuh.",
        ],
      },
    ],
    populer: 97,
  },
];
