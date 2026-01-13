const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

async function initDatabase() {
    let connection;
    
    try {
        // Connect without database first
        connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            port: process.env.DB_PORT,
            multipleStatements: true
        });

        console.log('🔌 Connected to MySQL server');

        // Create database if not exists
        await connection.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME}`);
        console.log(`✅ Database '${process.env.DB_NAME}' created/verified`);

        // Use the database
        await connection.query(`USE ${process.env.DB_NAME}`);

        // Read and execute schema
        const schemaPath = path.join(__dirname, '../../database/schema.sql');
        const schema = fs.readFileSync(schemaPath, 'utf8');
        
        // Remove the CREATE DATABASE and USE statements from schema as we already did it
        const cleanSchema = schema
            .replace(/CREATE DATABASE IF NOT EXISTS.*?;/gi, '')
            .replace(/USE.*?;/gi, '');

        await connection.query(cleanSchema);
        console.log('✅ Database schema created/updated');

        // Hash admin password
        const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'admin123', 10);

        // Insert default admin
        await connection.query(
            `INSERT INTO admins (username, email, password, full_name) 
             VALUES (?, ?, ?, ?) 
             ON DUPLICATE KEY UPDATE password = VALUES(password)`,
            [
                process.env.ADMIN_USERNAME || 'admin',
                process.env.ADMIN_EMAIL || 'admin@nusantara-heritage.id',
                hashedPassword,
                'Administrator'
            ]
        );
        console.log('✅ Default admin created/updated');
        console.log(`📧 Admin Username: ${process.env.ADMIN_USERNAME || 'admin'}`);
        console.log(`🔑 Admin Password: ${process.env.ADMIN_PASSWORD || 'admin123'}`);

        // Insert sample data
        await insertSampleData(connection);

        console.log('\n🎉 Database initialization completed successfully!');
        console.log('🚀 You can now start the server with: npm start');

    } catch (error) {
        console.error('❌ Error initializing database:', error.message);
        throw error;
    } finally {
        if (connection) {
            await connection.end();
        }
    }
}

async function insertSampleData(connection) {
    console.log('\n📝 Inserting sample data...');

    // Sample Traditional Dances
    const dances = [
        ['TD001', 'Tari Kecak', 'Bali', 'Bali', 'Tarian ritual yang menggambarkan kisah Ramayana', 'ritual', 'Tari Kecak diciptakan pada tahun 1930-an oleh Wayan Limbak dan pelukis Jerman Walter Spies', null, null],
        ['TD002', 'Tari Saman', 'Aceh', 'Aceh', 'Tarian tradisional suku Gayo yang biasanya ditampilkan untuk merayakan peristiwa penting', 'ritual', 'Tari Saman berasal dari Dataran Tinggi Gayo', null, null],
        ['TD003', 'Tari Pendet', 'Bali', 'Bali', 'Tarian penyambutan yang mengekspresikan penerimaan terhadap turunnya dewata ke dunia', 'welcome', 'Tari Pendet awalnya adalah tari pemujaan yang banyak diperagakan di pura', null, null],
        ['TD004', 'Tari Jaipong', 'Jawa Barat', 'Jawa Barat', 'Tarian yang menggabungkan gerakan tari rakyat tradisional seperti Ketuk Tilu, Kliningan, dan Bajidoran', 'entertainment', 'Diciptakan oleh seniman H. Suanda pada tahun 1976', null, null],
        ['TD005', 'Tari Serimpi', 'Yogyakarta', 'DI Yogyakarta', 'Tarian klasik keraton yang ditarikan oleh empat penari putri', 'court', 'Tari Serimpi merupakan tarian klasik yang berkembang di lingkungan Keraton Yogyakarta', null, null]
    ];

    for (const dance of dances) {
        try {
            await connection.query(
                'INSERT IGNORE INTO traditional_dances (code, name, origin, province, description, type, history, image_url, video_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
                dance
            );
        } catch (err) {
            console.log(`⚠️  Dance ${dance[1]} already exists, skipping...`);
        }
    }

    // Sample Batik Patterns
    const batiks = [
        ['BT001', 'Batik Parang', 'Yogyakarta', 'DI Yogyakarta', 'Motif batik dengan pola garis diagonal yang menyerupai pedang', 'Melambangkan kekuatan, keberanian, dan keteguhan hati', 'geometric', 'Parang berarti pedang atau pisau, motif ini melambangkan perjuangan melawan kejahatan', null],
        ['BT002', 'Batik Kawung', 'Yogyakarta', 'DI Yogyakarta', 'Motif batik dengan bentuk geometris yang menyerupai buah aren', 'Melambangkan kesucian, umur panjang, dan kesempurnaan', 'geometric', 'Kawung adalah salah satu motif tertua yang diperkirakan sudah ada sejak abad ke-13', null],
        ['BT003', 'Batik Mega Mendung', 'Cirebon', 'Jawa Barat', 'Motif batik dengan bentuk awan bergumpal-gumpal', 'Melambangkan kesejukan, ketenangan, dan pembawa hujan', 'symbolic', 'Motif ini mendapat pengaruh budaya Tiongkok', null],
        ['BT004', 'Batik Truntum', 'Surakarta', 'Jawa Tengah', 'Motif batik dengan pola bintang-bintang kecil', 'Melambangkan cinta kasih yang tumbuh kembali', 'flora', 'Diciptakan oleh permaisuri Sunan Pakubuwono III', null],
        ['BT005', 'Batik Sido Mukti', 'Surakarta', 'Jawa Tengah', 'Motif batik yang melambangkan kehidupan yang sejahtera', 'Melambangkan kesejahteraan dan kebahagiaan', 'mixed', 'Sido berarti menjadi dan mukti berarti sejahtera', null]
    ];

    for (const batik of batiks) {
        try {
            await connection.query(
                'INSERT IGNORE INTO batik_patterns (code, name, origin, province, description, meaning, pattern_type, philosophy, image_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
                batik
            );
        } catch (err) {
            console.log(`⚠️  Batik ${batik[1]} already exists, skipping...`);
        }
    }

    // Sample Wayang Characters
    const wayangChars = [
        ['WY001', 'Arjuna', 'hero', 'Mahabharata', 'Kesatria Pandawa yang ketiga, terkenal dengan ketampanan dan kemahiran memanah', 'Tampan, bijaksana, mahir memanah, setia', 'Panah Pasopati', null, null],
        ['WY002', 'Bima', 'hero', 'Mahabharata', 'Kesatria Pandawa yang kedua, terkenal dengan kekuatan fisiknya', 'Kuat, jujur, berani, setia kawan', 'Kuku Pancanaka, Gada Rujakpala', null, null],
        ['WY003', 'Gatotkaca', 'hero', 'Mahabharata', 'Putra Bima yang dapat terbang dan memiliki kulit sekuat baja', 'Dapat terbang, kulit sekuat baja, kuat', 'Tangan kosong', null, null],
        ['WY004', 'Rama', 'hero', 'Ramayana', 'Pangeran dari Kerajaan Ayodhya yang terkenal bijaksana', 'Bijaksana, setia, mahir memanah', 'Busur dan panah', null, null],
        ['WY005', 'Sinta', 'princess', 'Ramayana', 'Permaisuri Rama yang terkenal dengan kesetiaan dan kesuciannya', 'Setia, suci, cantik', 'Tidak bersenjata', null, null],
        ['WY006', 'Rahwana', 'villain', 'Ramayana', 'Raja Alengka yang menculik Dewi Sinta', 'Kuat, berkepala sepuluh, sombong', 'Berbagai senjata sakti', null, null]
    ];

    for (const wayang of wayangChars) {
        try {
            await connection.query(
                'INSERT IGNORE INTO wayang_characters (code, name, character_type, story_origin, description, characteristics, powers, weapons, image_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
                wayang
            );
        } catch (err) {
            console.log(`⚠️  Wayang ${wayang[1]} already exists, skipping...`);
        }
    }

    // Sample Culinary
    const culinary = [
        ['CL001', 'Rendang', 'Sumatera Barat', 'Sumatera Barat', 'Masakan daging dengan bumbu rempah khas Minangkabau', 'main_course', 'Daging sapi, santan, cabai, bawang merah, bawang putih, lengkuas, jahe, kunyit', 'Dimasak dengan api kecil hingga bumbu meresap dan mengering', 'Disajikan dengan nasi putih', null],
        ['CL002', 'Gudeg', 'Yogyakarta', 'DI Yogyakarta', 'Masakan nangka muda yang dimasak dengan santan', 'main_course', 'Nangka muda, santan, gula merah, bawang putih, daun salam, daun jati', 'Dimasak dengan api kecil selama berjam-jam', 'Disajikan dengan nasi, ayam, telur, dan sambal krecek', null],
        ['CL003', 'Soto Betawi', 'Jakarta', 'DKI Jakarta', 'Soto khas Betawi dengan kuah santan yang gurih', 'main_course', 'Daging sapi, jeroan, santan, tomat, kentang, bawang goreng', 'Dimasak dengan santan dan rempah-rempah', 'Disajikan dengan nasi dan emping', null],
        ['CL004', 'Pempek', 'Palembang', 'Sumatera Selatan', 'Makanan khas Palembang yang terbuat dari ikan dan sagu', 'snack', 'Ikan tenggiri, sagu, telur, bawang putih', 'Digiling, dibentuk, direbus kemudian digoreng', 'Disajikan dengan kuah cuko', null],
        ['CL005', 'Klepon', 'Jawa', 'Jawa Tengah', 'Kue tradisional berbentuk bulat dengan isian gula merah', 'dessert', 'Tepung ketan, gula merah, kelapa parut, daun pandan', 'Direbus hingga mengapung', 'Disajikan dengan taburan kelapa parut', null]
    ];

    for (const food of culinary) {
        try {
            await connection.query(
                'INSERT IGNORE INTO culinary (code, name, origin, province, description, category, ingredients, cooking_method, serving_suggestion, image_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
                food
            );
        } catch (err) {
            console.log(`⚠️  Culinary ${food[1]} already exists, skipping...`);
        }
    }

    // Sample Ceremonies
    const ceremonies = [
        ['CR001', 'Ngaben', 'Bali', 'Bali', 'Upacara kremasi jenazah dalam kepercayaan Hindu Bali', 'funeral', 'Upacara untuk membebaskan roh dari ikatan duniawi', 'Prosesi pembakaran jenazah dengan ritual khusus', 'Kain putih, sesaji, banten', null],
        ['CR002', 'Tabuik', 'Pariaman', 'Sumatera Barat', 'Upacara peringatan hari Asyura dalam Islam', 'religious', 'Memperingati gugurnya Husain bin Ali', 'Prosesi arak-arakan tabuik ke laut', 'Tabuik (replika makam Husain)', null],
        ['CR003', 'Sekaten', 'Yogyakarta', 'DI Yogyakarta', 'Peringatan Maulid Nabi Muhammad SAW', 'religious', 'Merayakan kelahiran Nabi Muhammad', 'Prosesi gamelan sekaten di alun-alun', 'Gamelan sekaten, gunungan', null],
        ['CR004', 'Ruwatan', 'Jawa', 'Jawa Tengah', 'Upacara pembersihan diri dari pengaruh buruk', 'religious', 'Membersihkan dari pengaruh Batara Kala', 'Pertunjukan wayang dengan lakon khusus', 'Sesaji, wayang', null],
        ['CR005', 'Kasada', 'Probolinggo', 'Jawa Timur', 'Upacara persembahan kepada Sang Hyang Widhi di Gunung Bromo', 'religious', 'Ucapan syukur dan permohonan berkah', 'Melempar sesaji ke kawah Bromo', 'Hasil bumi, ternak, uang', null]
    ];

    for (const ceremony of ceremonies) {
        try {
            await connection.query(
                'INSERT IGNORE INTO ceremonies (code, name, origin, province, description, type, meaning, procedures, requirements, image_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
                ceremony
            );
        } catch (err) {
            console.log(`⚠️  Ceremony ${ceremony[1]} already exists, skipping...`);
        }
    }

    console.log('✅ Sample data inserted successfully');
}

// Run if called directly
if (require.main === module) {
    initDatabase()
        .then(() => process.exit(0))
        .catch(err => {
            console.error(err);
            process.exit(1);
        });
}

module.exports = initDatabase;