const db = require('../config/database.js');

async function seedAllData() {
    console.log('🌱 Starting seeding process...\n');

    try {
        // Seed Wayang Characters
        await seedWayangCharacters();
        
        // Seed Culinary
        await seedCulinary();
        
        // Seed Ceremonies
        await seedCeremonies();
        
        console.log('\n🎉 All data seeded successfully!');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding data:', error);
        process.exit(1);
    }
}

async function seedWayangCharacters() {
    console.log('📝 Seeding Wayang Characters...');
    
    const wayangData = [
        {
            code: 'WY001',
            name: 'Arjuna',
            character_type: 'hero',
            story_origin: 'Mahabharata',
            description: 'Kesatria Pandawa yang ketiga, terkenal dengan ketampanan, kebijaksanaan, dan kemahiran memanah. Arjuna adalah putra Pandu dan Kunti yang lahir dari dewa Indra.',
            characteristics: 'Tampan, bijaksana, mahir memanah, setia, rendah hati, dan sangat dicintai para bidadari',
            powers: 'Mahir dalam segala jenis senjata, terutama panah. Memiliki panah sakti Pasopati yang diberikan Dewa Siwa',
            weapons: 'Panah Pasopati, Busur Gandewa, Keris Kalanadah',
            image_url: null
        },
        {
            code: 'WY002',
            name: 'Bima',
            character_type: 'hero',
            story_origin: 'Mahabharata',
            description: 'Kesatria Pandawa yang kedua, terkenal dengan kekuatan fisik yang luar biasa. Bima adalah putra Pandu dan Kunti yang lahir dari dewa Bayu (dewa angin).',
            characteristics: 'Sangat kuat, jujur, berani, setia kawan, temperamental, dan tidak suka basa-basi',
            powers: 'Kekuatan fisik luar biasa, kuku besi (Pancanaka), dan napas beracun',
            weapons: 'Kuku Pancanaka, Gada Rujakpala (gada berduri)',
            image_url: null
        },
        {
            code: 'WY003',
            name: 'Gatotkaca',
            character_type: 'hero',
            story_origin: 'Mahabharata',
            description: 'Putra Bima dan Arimbi, ksatria yang dapat terbang dan memiliki tubuh sekuat baja. Dijuluki sebagai "Ksatria Pringgadani".',
            characteristics: 'Dapat terbang tanpa sayap, tubuh sekuat baja, gagah berani, setia, dan berbakti kepada ayahnya',
            powers: 'Terbang dengan kecepatan tinggi, tubuh kebal senjata (kecuali Kuntawijaya), kekuatan super',
            weapons: 'Tangan kosong (tidak memerlukan senjata)',
            image_url: null
        },
        {
            code: 'WY004',
            name: 'Rama',
            character_type: 'hero',
            story_origin: 'Ramayana',
            description: 'Pangeran dari Kerajaan Ayodhya, putra Raja Dasarata. Rama adalah perwujudan dharma (kebenaran) dan menjadi tokoh utama dalam kisah Ramayana.',
            characteristics: 'Bijaksana, setia, sabar, mahir memanah, selalu menjunjung tinggi kebenaran dan keadilan',
            powers: 'Mahir dalam ilmu perang dan memanah, memiliki berbagai senjata sakti',
            weapons: 'Busur dan panah, berbagai senjata sakti pemberian para dewa',
            image_url: null
        },
        {
            code: 'WY005',
            name: 'Sinta',
            character_type: 'princess',
            story_origin: 'Ramayana',
            description: 'Permaisuri Rama, putri Raja Janaka dari Kerajaan Mithila. Sinta adalah simbol kesucian, kesetiaan, dan kesabaran dalam budaya Jawa.',
            characteristics: 'Cantik jelita, setia, suci, sabar, dan taat kepada suami',
            powers: 'Kesucian hati yang tidak dapat ternoda',
            weapons: 'Tidak memiliki senjata',
            image_url: null
        },
        {
            code: 'WY006',
            name: 'Rahwana',
            character_type: 'villain',
            story_origin: 'Ramayana',
            description: 'Raja Alengka yang berkepala sepuluh dan berlengan dua puluh. Rahwana menculik Dewi Sinta karena terpesona kecantikannya, yang menjadi awal perang besar.',
            characteristics: 'Sangat kuat, sombong, pandai, menguasai ilmu kesaktian tinggi, namun dikuasai nafsu',
            powers: 'Kekuatan luar biasa, dapat berubah wujud, menguasai berbagai ilmu kesaktian',
            weapons: 'Berbagai senjata sakti, termasuk keris dan tombak',
            image_url: null
        },
        {
            code: 'WY007',
            name: 'Hanoman',
            character_type: 'hero',
            story_origin: 'Ramayana',
            description: 'Panglima pasukan kera, putra Dewa Bayu. Hanoman adalah tokoh setia yang membantu Rama dalam mencari dan menyelamatkan Sinta dari Rahwana.',
            characteristics: 'Sangat setia, kuat, dapat terbang, pandai, dan memiliki berbagai kesaktian',
            powers: 'Dapat mengubah ukuran tubuh, terbang, kekuatan super, tidak dapat mati',
            weapons: 'Gada, taring, dan cakar',
            image_url: null
        },
        {
            code: 'WY008',
            name: 'Yudhistira',
            character_type: 'king',
            story_origin: 'Mahabharata',
            description: 'Pandawa tertua, putra Pandu dan Kunti dari Dewa Dharma. Yudhistira adalah raja yang sangat bijaksana dan selalu menjunjung tinggi kebenaran.',
            characteristics: 'Sangat bijaksana, jujur, adil, sabar, dan tidak pernah berbohong',
            powers: 'Kebijaksanaan tinggi, mahir dalam ilmu pemerintahan dan strategi',
            weapons: 'Tombak',
            image_url: null
        },
        {
            code: 'WY009',
            name: 'Kresna',
            character_type: 'god',
            story_origin: 'Mahabharata',
            description: 'Penjelmaan Dewa Wisnu, raja Dwarawati, dan sepupu Pandawa. Kresna menjadi penasihat dan kusir kereta Arjuna dalam perang Bharatayuddha.',
            characteristics: 'Sangat bijaksana, pandai bermuslihat, setia kepada kebenaran, dan selalu memberikan nasihat yang tepat',
            powers: 'Memiliki semua kesaktian sebagai penjelmaan Dewa Wisnu',
            weapons: 'Cakra (senjata berbentuk roda)',
            image_url: null
        },
        {
            code: 'WY010',
            name: 'Werkudara',
            character_type: 'hero',
            story_origin: 'Mahabharata',
            description: 'Nama lain dari Bima saat dewasa. Werkudara berarti "gajah yang kuat", menggambarkan kekuatan Bima yang luar biasa.',
            characteristics: 'Sama dengan Bima - sangat kuat, jujur, berani, dan tidak suka kemunafikan',
            powers: 'Kekuatan fisik luar biasa, kuku Pancanaka, napas beracun',
            weapons: 'Gada Rujakpala',
            image_url: null
        },
        {
            code: 'WY011',
            name: 'Nakula',
            character_type: 'hero',
            story_origin: 'Mahabharata',
            description: 'Pandawa keempat, putra Pandu dan Madri dari Dewa Aswin. Nakula terkenal dengan ketampanan dan kemahirannya dalam merawat kuda.',
            characteristics: 'Tampan, ahli merawat kuda, mahir berperang, setia, dan berbakti',
            powers: 'Mahir dalam ilmu perawatan kuda dan pengobatan',
            weapons: 'Pedang',
            image_url: null
        },
        {
            code: 'WY012',
            name: 'Sadewa',
            character_type: 'hero',
            story_origin: 'Mahabharata',
            description: 'Pandawa kelima, adik kembar Nakula, putra Pandu dan Madri. Sadewa adalah ahli nujum dan pandai dalam ilmu perbintangan.',
            characteristics: 'Pandai, ahli nujum, bijaksana, setia, dan dapat melihat masa depan',
            powers: 'Dapat meramal masa depan, menguasai ilmu perbintangan',
            weapons: 'Pedang',
            image_url: null
        }
    ];

    for (const wayang of wayangData) {
        try {
            await db.query(
                `INSERT INTO wayang_characters 
                (code, name, character_type, story_origin, description, characteristics, powers, weapons, image_url) 
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                ON DUPLICATE KEY UPDATE name=name`,
                [
                    wayang.code, wayang.name, wayang.character_type, wayang.story_origin,
                    wayang.description, wayang.characteristics, wayang.powers, wayang.weapons, wayang.image_url
                ]
            );
            console.log(`  ✓ ${wayang.name}`);
        } catch (err) {
            console.log(`  ⚠ ${wayang.name} already exists, skipping...`);
        }
    }
    
    console.log('✅ Wayang Characters seeded!\n');
}

async function seedCulinary() {
    console.log('📝 Seeding Culinary Data...');
    
    const culinaryData = [
        {
            code: 'CL001',
            name: 'Rendang',
            origin: 'Sumatera Barat',
            province: 'Sumatera Barat',
            description: 'Masakan daging sapi dengan bumbu rempah yang kaya, dimasak dalam waktu lama dengan santan hingga kering dan bumbu meresap sempurna.',
            category: 'main_course',
            ingredients: 'Daging sapi, santan, cabai merah, bawang merah, bawang putih, jahe, lengkuas, kunyit, serai, daun jeruk, daun kunyit, kelapa sangrai',
            cooking_method: 'Daging dipotong, bumbu dihaluskan dan ditumis, masukkan daging dan santan, masak dengan api kecil selama 4-6 jam hingga bumbu meresap dan mengering',
            serving_suggestion: 'Disajikan dengan nasi putih hangat, kerupuk, dan sambal',
            image_url: null
        },
        {
            code: 'CL002',
            name: 'Gudeg',
            origin: 'Yogyakarta',
            province: 'DI Yogyakarta',
            description: 'Masakan nangka muda yang dimasak dengan santan dan gula jawa, menghasilkan rasa manis dan gurih khas Yogyakarta.',
            category: 'main_course',
            ingredients: 'Nangka muda, santan, gula merah, bawang putih, bawang merah, ketumbar, lengkuas, daun salam, daun jati (untuk warna)',
            cooking_method: 'Nangka dipotong, dimasak dengan santan, gula merah, dan bumbu dengan api kecil selama 5-8 jam hingga empuk dan berwarna coklat',
            serving_suggestion: 'Disajikan dengan nasi, ayam kampung, telur pindang, sambal goreng krecek, dan tahu/tempe bacem',
            image_url: null
        },
        {
            code: 'CL003',
            name: 'Soto Betawi',
            origin: 'Jakarta',
            province: 'DKI Jakarta',
            description: 'Soto khas Betawi dengan kuah santan yang gurih, berisi daging sapi, jeroan, dan sayuran.',
            category: 'main_course',
            ingredients: 'Daging sapi, jeroan (babat, paru), santan, tomat, kentang, bawang putih, bawang merah, kemiri, jahe, serai, daun jeruk, daun bawang',
            cooking_method: 'Rebus daging dan jeroan hingga empuk, tumis bumbu, masukkan daging dan kuah kaldu, tambahkan santan dan sayuran, masak hingga matang',
            serving_suggestion: 'Disajikan dengan nasi, emping, dan sambal',
            image_url: null
        },
        {
            code: 'CL004',
            name: 'Pempek',
            origin: 'Palembang',
            province: 'Sumatera Selatan',
            description: 'Makanan khas Palembang yang terbuat dari ikan tenggiri dan tepung sagu, dengan berbagai bentuk dan isian.',
            category: 'snack',
            ingredients: 'Ikan tenggiri (digiling halus), tepung sagu/tapioka, telur, air es, bawang putih, garam, untuk cuko: gula merah, cuka, cabai, bawang putih, ebi',
            cooking_method: 'Campur ikan giling dengan sagu dan bumbu, bentuk sesuai selera (kapal selam, lenjer, adaan), rebus dalam air mendidih hingga mengapung, goreng sebentar',
            serving_suggestion: 'Disajikan dengan kuah cuko (kuah asam manis pedas), irisan mentimun, dan mie kuning',
            image_url: null
        },
        {
            code: 'CL005',
            name: 'Klepon',
            origin: 'Jawa Tengah',
            province: 'Jawa Tengah',
            description: 'Kue tradisional berbentuk bulat dengan isian gula merah cair, terbuat dari tepung ketan dan ditaburi kelapa parut.',
            category: 'dessert',
            ingredients: 'Tepung ketan, air daun pandan/suji (untuk warna hijau), gula merah, kelapa parut, garam',
            cooking_method: 'Campur tepung ketan dengan air pandan hingga kalis, ambil sedikit adonan, isi dengan gula merah, bentuk bulat, rebus hingga mengapung',
            serving_suggestion: 'Disajikan dengan taburan kelapa parut yang sudah dikukus dengan sedikit garam',
            image_url: null
        },
        {
            code: 'CL006',
            name: 'Sate Ayam',
            origin: 'Jawa Tengah',
            province: 'Jawa Tengah',
            description: 'Potongan daging ayam yang ditusuk dengan bambu, dibumbui dan dibakar, disajikan dengan bumbu kacang atau kecap.',
            category: 'main_course',
            ingredients: 'Daging ayam, kecap manis, bawang putih, kemiri, ketumbar, garam, untuk bumbu kacang: kacang tanah, cabai, bawang putih, gula merah, asam jawa',
            cooking_method: 'Potong daging ayam, marinasi dengan bumbu, tusuk dengan lidi bambu, bakar sambil diolesi bumbu hingga matang',
            serving_suggestion: 'Disajikan dengan bumbu kacang, lontong/nasi, irisan bawang merah dan cabai, kerupuk',
            image_url: null
        },
        {
            code: 'CL007',
            name: 'Gado-gado',
            origin: 'Jakarta',
            province: 'DKI Jakarta',
            description: 'Salad sayuran rebus khas Indonesia dengan saus kacang yang gurih dan sedikit manis.',
            category: 'main_course',
            ingredients: 'Kol, tauge, kangkung, kentang, kacang panjang, tahu, tempe, telur rebus, lontong, untuk bumbu: kacang tanah, cabai, bawang putih, gula merah, asam jawa, kecap manis',
            cooking_method: 'Rebus sayuran, goreng tahu dan tempe, haluskan bumbu kacang, campur semua bahan dengan bumbu kacang',
            serving_suggestion: 'Disajikan dengan lontong, kerupuk, dan emping',
            image_url: null
        },
        {
            code: 'CL008',
            name: 'Nasi Goreng',
            origin: 'Indonesia',
            province: 'Nasional',
            description: 'Nasi yang digoreng dengan bumbu dan berbagai macam tambahan seperti telur, ayam, atau seafood.',
            category: 'main_course',
            ingredients: 'Nasi putih, telur, bawang merah, bawang putih, cabai, kecap manis, garam, merica, ayam/udang (opsional), sayuran',
            cooking_method: 'Tumis bumbu halus, masukkan nasi dan aduk rata, tambahkan kecap dan bumbu, buat lubang di tengah dan masak telur orak-arik, campur semua',
            serving_suggestion: 'Disajikan dengan telur mata sapi/dadar, kerupuk, acar, dan lalapan',
            image_url: null
        },
        {
            code: 'CL009',
            name: 'Rawon',
            origin: 'Jawa Timur',
            province: 'Jawa Timur',
            description: 'Sup daging sapi dengan kuah hitam pekat yang berasal dari kluwek, khas Jawa Timur.',
            category: 'main_course',
            ingredients: 'Daging sapi, kluwek, bawang merah, bawang putih, kemiri, ketumbar, lengkuas, serai, daun jeruk, daun salam, garam',
            cooking_method: 'Rebus daging hingga empuk, tumis bumbu halus dengan kluwek, masukkan ke dalam kaldu daging, masak hingga bumbu meresap',
            serving_suggestion: 'Disajikan dengan nasi, tauge mentah, telur asin, sambal terasi, dan kerupuk',
            image_url: null
        },
        {
            code: 'CL010',
            name: 'Es Cendol',
            origin: 'Jawa Barat',
            province: 'Jawa Barat',
            description: 'Minuman es tradisional dengan cendol (tepung beras hijau), santan, gula merah, dan es serut.',
            category: 'beverage',
            ingredients: 'Tepung beras, tepung sagu, air daun pandan/suji, santan, gula merah, es batu',
            cooking_method: 'Masak tepung dengan air pandan hingga kental, cetak menjadi cendol dengan saringan khusus, rebus gula merah dengan air, sajikan dengan santan dan es',
            serving_suggestion: 'Disajikan dingin dengan tambahan nangka atau tape ketan hitam',
            image_url: null
        },
        {
            code: 'CL011',
            name: 'Bakso',
            origin: 'Indonesia',
            province: 'Nasional',
            description: 'Bola daging yang terbuat dari campuran daging sapi giling dan tepung tapioka, disajikan dalam kuah kaldu.',
            category: 'main_course',
            ingredients: 'Daging sapi giling, tepung tapioka, bawang putih, garam, merica, es batu, untuk kuah: tulang sapi, bawang putih, daun bawang, seledri',
            cooking_method: 'Giling daging dengan bumbu dan es, campur dengan tepung tapioka, bentuk bulat, rebus hingga mengapung, buat kaldu dari tulang sapi',
            serving_suggestion: 'Disajikan dengan mie, bihun, tahu, pangsit goreng, sambal, dan kecap',
            image_url: null
        },
        {
            code: 'CL012',
            name: 'Kerak Telor',
            origin: 'Jakarta',
            province: 'DKI Jakarta',
            description: 'Makanan tradisional Betawi yang terbuat dari beras ketan putih, telur ayam/bebek, ebi, dan kelapa sangrai.',
            category: 'snack',
            ingredients: 'Beras ketan putih, telur ayam atau bebek, ebi kering, kelapa sangrai, bawang merah goreng, cabai merah, garam',
            cooking_method: 'Sangrai beras ketan, masukkan telur dan bumbu ke dalam wajan kecil di atas arang, balik dan masak hingga kecoklatan',
            serving_suggestion: 'Disajikan langsung dalam wadah kecil, dimakan selagi hangat',
            image_url: null
        }
    ];

    for (const food of culinaryData) {
        try {
            await db.query(
                `INSERT INTO culinary 
                (code, name, origin, province, description, category, ingredients, cooking_method, serving_suggestion, image_url) 
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                ON DUPLICATE KEY UPDATE name=name`,
                [
                    food.code, food.name, food.origin, food.province, food.description,
                    food.category, food.ingredients, food.cooking_method, food.serving_suggestion, food.image_url
                ]
            );
            console.log(`  ✓ ${food.name}`);
        } catch (err) {
            console.log(`  ⚠ ${food.name} already exists, skipping...`);
        }
    }
    
    console.log('✅ Culinary data seeded!\n');
}

async function seedCeremonies() {
    console.log('📝 Seeding Ceremonies Data...');
    
    const ceremoniesData = [
        {
            code: 'CR001',
            name: 'Ngaben',
            origin: 'Bali',
            province: 'Bali',
            description: 'Upacara kremasi jenazah dalam kepercayaan Hindu Bali yang bertujuan untuk membebaskan roh dari ikatan duniawi.',
            type: 'funeral',
            meaning: 'Ngaben adalah proses mengembalikan unsur-unsur alam (Panca Maha Butha) ke asalnya dan membebaskan atma (roh) agar dapat mencapai surga atau bereinkarnasi',
            procedures: 'Persiapan bade (menara kremasi), prosesi pengambilan jenazah, pawai menuju kuburan, pembakaran jenazah, pengambilan abu untuk upacara Nyekah dan Memukur',
            requirements: 'Bade (menara), lembu (wadah jenazah berbentuk banteng/singa), sesaji, kain putih, air suci, banten (sesajen lengkap)',
            image_url: null
        },
        {
            code: 'CR002',
            name: 'Tabuik',
            origin: 'Pariaman',
            province: 'Sumatera Barat',
            description: 'Upacara peringatan hari Asyura (10 Muharram) yang mengenang gugurnya Husain bin Ali, cucu Nabi Muhammad SAW.',
            type: 'religious',
            meaning: 'Mengenang pengorbanan Husain bin Ali dalam perjuangan menegakkan kebenaran dan keadilan',
            procedures: 'Pembuatan tabuik (replika makam), hoyak tabuik (menaikkan tabuik), arak tabuik (pawai), mandi tabuik, tabuik dilarung ke laut',
            requirements: 'Tabuik (replika makam), gamelan, pakaian adat, sesaji, dan partisipasi masyarakat',
            image_url: null
        },
        {
            code: 'CR003',
            name: 'Sekaten',
            origin: 'Yogyakarta',
            province: 'DI Yogyakarta',
            description: 'Peringatan Maulid Nabi Muhammad SAW yang dimulai sejak masa Kerajaan Demak dan diteruskan Kesultanan Yogyakarta.',
            type: 'religious',
            meaning: 'Merayakan kelahiran Nabi Muhammad SAW dan menyebarkan ajaran Islam melalui budaya Jawa',
            procedures: 'Pengeluaran gamelan Kyai Nogowilogo dan Kyai Gunturmadu dari keraton, dimainkan di Masjid Agung selama seminggu, puncaknya adalah grebeg maulud dengan gunungan',
            requirements: 'Gamelan sekaten, gunungan (tumpeng raksasa), pakaian adat keraton, sesaji',
            image_url: null
        },
        {
            code: 'CR004',
            name: 'Ruwatan',
            origin: 'Jawa',
            province: 'Jawa Tengah',
            description: 'Upacara pembersihan diri dari pengaruh buruk atau sukerta, terutama untuk anak-anak yang dianggap sukerta (bernasib sial menurut primbon Jawa).',
            type: 'religious',
            meaning: 'Membersihkan diri dari pengaruh Batara Kala (raksasa pemakan anak sukerta) dan menghindarkan dari malapetaka',
            procedures: 'Pertunjukan wayang kulit dengan lakon Murwakala yang dipimpin dalang, anak yang diruwat duduk di depan layar, diberi air suci dan sesaji',
            requirements: 'Dalang, wayang kulit, gamelan, sesaji lengkap, air suci, kembang setaman',
            image_url: null
        },
        {
            code: 'CR005',
            name: 'Kasada',
            origin: 'Probolinggo',
            province: 'Jawa Timur',
            description: 'Upacara adat suku Tengger yang dilakukan di kawah Gunung Bromo sebagai wujud syukur dan permohonan berkah.',
            type: 'religious',
            meaning: 'Mengingat pengorbanan Roro Anteng dan Joko Seger (leluhur Tengger) dan memohon keselamatan serta berkah kepada Sang Hyang Widhi',
            procedures: 'Persiapan sesaji, prosesi ke Pura Luhur Poten, doa bersama dipimpin dukun pandita, melempar sesaji ke kawah Bromo',
            requirements: 'Hasil bumi (sayuran, buah), ternak (ayam, kambing), uang, bunga, doa, dan keikhlasan',
            image_url: null
        },
        {
            code: 'CR006',
            name: 'Tedak Siten',
            origin: 'Jawa',
            province: 'Jawa Tengah',
            description: 'Upacara adat Jawa untuk bayi yang pertama kali turun ke tanah, biasanya dilakukan saat anak berusia 7-8 bulan.',
            type: 'coming_of_age',
            meaning: 'Menandai tahap baru dalam kehidupan anak, menginjak bumi pertama kali, dan doa agar anak tumbuh sehat serta berbudi luhur',
            procedures: 'Anak dimandikan dengan bunga, didandani, diarak, dinaiki tangga dari tebu wulung, menginjak tumpeng dan memilih isi jadah (bola-bola ketan)',
            requirements: 'Tumpeng, jadah isi mainan/uang/buku, tangga dari tebu wulung, kurungan ayam, kain jarik, air bunga',
            image_url: null
        },
        {
            code: 'CR007',
            name: 'Mitoni',
            origin: 'Jawa',
            province: 'Jawa Tengah',
            description: 'Upacara selamatan untuk ibu hamil yang memasuki usia kehamilan 7 bulan (tingkeban).',
            type: 'religious',
            meaning: 'Memohon keselamatan ibu dan bayi, serta mendoakan agar persalinan berjalan lancar',
            procedures: 'Siraman (memandikan ibu hamil), ganti kain jarik 7 kali, memecah kelapa gading oleh suami, membaca doa dan tahlil',
            requirements: 'Kelapa gading, kain jarik 7 helai, bunga setaman, sesaji, rujak, jenang abang putih, tumpeng',
            image_url: null
        },
        {
            code: 'CR008',
            name: 'Upacara Labuhan',
            origin: 'Yogyakarta',
            province: 'DI Yogyakarta',
            description: 'Upacara persembahan kepada Kanjeng Ratu Kidul (Nyai Roro Kidul) yang dilakukan Keraton Yogyakarta setiap tahun.',
            type: 'religious',
            meaning: 'Menjalin hubungan spiritual antara Keraton Yogyakarta dengan kekuatan alam, memohon berkah dan keselamatan',
            procedures: 'Persiapan sesaji dari keraton, arak-arakan menuju pantai (Parangkusumo), hanyutkan sesaji ke laut, doa dan ritual khusus',
            requirements: 'Sesaji keraton (pakaian, makanan, kembang), abdi dalem, gamelan, doa dan ritual khusus',
            image_url: null
        },
        {
            code: 'CR009',
            name: 'Erau',
            origin: 'Kutai',
            province: 'Kalimantan Timur',
            description: 'Upacara adat terbesar Kesultanan Kutai Kartanegara yang diselenggarakan untuk merayakan peristiwa penting kesultanan.',
            type: 'festival',
            meaning: 'Syukuran atas kedamaian, kemakmuran, dan peristiwa penting dalam kesultanan, juga sebagai ajang mempererat persaudaraan',
            procedures: 'Berbagai ritual adat: beluluh (mandi dengan air kuning), mendirikan tiang ayu, prosesi pembukaan, tari-tarian adat, pesta rakyat',
            requirements: 'Tiang ayu (pohon beringin), gamelan, pakaian adat, sesaji, dan partisipasi seluruh masyarakat',
            image_url: null
        },
        {
            code: 'CR010',
            name: 'Rambu Solo',
            origin: 'Toraja',
            province: 'Sulawesi Selatan',
            description: 'Upacara pemakaman adat Toraja yang sangat megah dan berlangsung beberapa hari.',
            type: 'funeral',
            meaning: 'Menghormati dan mengantar arwah menuju Puya (alam roh), serta menunjukkan status sosial almarhum',
            procedures: 'Penyimpanan jenazah (bisa berbulan-bulan), persiapan upacara, pemotongan kerbau dan babi, pesta adat, pemakaman di liang batu',
            requirements: 'Kerbau (banyaknya menentukan status), babi, tongkonan (rumah adat), liang batu untuk makam, sesaji',
            image_url: null
        }
    ];

    for (const ceremony of ceremoniesData) {
        try {
            await db.query(
                `INSERT INTO ceremonies 
                (code, name, origin, province, description, type, meaning, procedures, requirements, image_url) 
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                ON DUPLICATE KEY UPDATE name=name`,
                [
                    ceremony.code, ceremony.name, ceremony.origin, ceremony.province, ceremony.description,
                    ceremony.type, ceremony.meaning, ceremony.procedures, ceremony.requirements, ceremony.image_url
                ]
            );
            console.log(`  ✓ ${ceremony.name}`);
        } catch (err) {
            console.log(`  ⚠ ${ceremony.name} already exists, skipping...`);
        }
    }
    
    console.log('✅ Ceremonies data seeded!\n');
}

// Run seeding
seedAllData();