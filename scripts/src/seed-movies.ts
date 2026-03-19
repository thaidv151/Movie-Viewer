import { db } from "@workspace/db";
import {
  moviesTable,
  genresTable,
  movieGenresTable,
  movieCastTable,
} from "@workspace/db/schema";

const genres = [
  { name: "Hành Động", slug: "hanh-dong" },
  { name: "Tình Cảm", slug: "tinh-cam" },
  { name: "Kinh Dị", slug: "kinh-di" },
  { name: "Hài Hước", slug: "hai-huoc" },
  { name: "Khoa Học Viễn Tưởng", slug: "khoa-hoc-vien-tuong" },
  { name: "Hoạt Hình", slug: "hoat-hinh" },
  { name: "Phiêu Lưu", slug: "phieu-luu" },
  { name: "Tâm Lý", slug: "tam-ly" },
  { name: "Tội Phạm", slug: "toi-pham" },
  { name: "Lịch Sử", slug: "lich-su" },
];

const movies = [
  {
    title: "Avengers: Endgame",
    originalTitle: "Avengers: Endgame",
    description:
      "Sau sự kiện thảm khốc của Infinity War, vũ trụ nằm trong đống đổ nát. Với sự giúp đỡ của các đồng minh còn lại, các Avengers tập hợp một lần nữa để đảo ngược hành động của Thanos và khôi phục trật tự vũ trụ.",
    posterUrl: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
    backdropUrl: "https://image.tmdb.org/t/p/original/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg",
    trailerUrl: "https://www.youtube.com/embed/TcMBFSGVi1c",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    releaseYear: 2019,
    duration: 181,
    rating: 8.4,
    director: "Anthony Russo, Joe Russo",
    featured: true,
    trending: true,
    views: 125000,
    genres: ["hanh-dong", "khoa-hoc-vien-tuong", "phieu-luu"],
    cast: ["Robert Downey Jr.", "Chris Evans", "Mark Ruffalo", "Chris Hemsworth", "Scarlett Johansson"],
  },
  {
    title: "Ký Sinh Trùng",
    originalTitle: "Parasite",
    description:
      "Gia đình Ki-taek nghèo khổ dần len lỏi vào gia đình giàu có của Park. Cuộc sống hai gia đình bắt đầu đan xen theo những cách không ngờ tới trong bộ phim đoạt giải Oscar này.",
    posterUrl: "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
    backdropUrl: "https://image.tmdb.org/t/p/original/ApiBzeaa95TNYliSbQ8pJv4Nalp.jpg",
    trailerUrl: "https://www.youtube.com/embed/5xH0HfJHsaY",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    releaseYear: 2019,
    duration: 132,
    rating: 8.6,
    director: "Bong Joon-ho",
    featured: true,
    trending: false,
    views: 89000,
    genres: ["tam-ly", "toi-pham", "hai-huoc"],
    cast: ["Song Kang-ho", "Lee Sun-kyun", "Cho Yeo-jeong", "Choi Woo-shik"],
  },
  {
    title: "Interstellar",
    originalTitle: "Interstellar",
    description:
      "Trong tương lai không xa, Trái Đất đang dần chết. Một nhóm phi hành gia dũng cảm thực hiện hành trình qua lỗ sâu không gian để tìm kiếm ngôi nhà mới cho nhân loại.",
    posterUrl: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    backdropUrl: "https://image.tmdb.org/t/p/original/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg",
    trailerUrl: "https://www.youtube.com/embed/zSWdZVtXT7E",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    releaseYear: 2014,
    duration: 169,
    rating: 8.7,
    director: "Christopher Nolan",
    featured: false,
    trending: true,
    views: 210000,
    genres: ["khoa-hoc-vien-tuong", "phieu-luu", "tam-ly"],
    cast: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain", "Michael Caine"],
  },
  {
    title: "The Dark Knight",
    originalTitle: "The Dark Knight",
    description:
      "Batman đối mặt với kẻ thù nguy hiểm nhất - Joker, kẻ chỉ muốn xem Gotham City bốc cháy. Một cuộc chiến không chỉ về thể xác mà còn về tâm hồn và đạo đức.",
    posterUrl: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    backdropUrl: "https://image.tmdb.org/t/p/original/hkBaDkMWbLaf8B1lsWsKX7Ew3Xq.jpg",
    trailerUrl: "https://www.youtube.com/embed/EXeTwQWrcwY",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    releaseYear: 2008,
    duration: 152,
    rating: 9.0,
    director: "Christopher Nolan",
    featured: false,
    trending: true,
    views: 350000,
    genres: ["hanh-dong", "toi-pham", "tam-ly"],
    cast: ["Christian Bale", "Heath Ledger", "Aaron Eckhart", "Michael Caine", "Maggie Gyllenhaal"],
  },
  {
    title: "Spirited Away",
    originalTitle: "Sen to Chihiro no Kamikakushi",
    description:
      "Cô bé 10 tuổi Chihiro vô tình lạc vào thế giới thần linh và phải làm việc ở đó để giải cứu cha mẹ đã bị biến thành lợn. Kiệt tác hoạt hình Nhật Bản.",
    posterUrl: "https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg",
    backdropUrl: "https://image.tmdb.org/t/p/original/Ab8mkHmkYADjU7wQiOkia9BzGvS.jpg",
    trailerUrl: "https://www.youtube.com/embed/ByXuk9QqQkk",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
    releaseYear: 2001,
    duration: 125,
    rating: 8.6,
    director: "Hayao Miyazaki",
    featured: true,
    trending: false,
    views: 95000,
    genres: ["hoat-hinh", "phieu-luu", "tam-ly"],
    cast: ["Daveigh Chase", "Suzanne Pleshette", "Miyu Irino"],
  },
  {
    title: "Inception",
    originalTitle: "Inception",
    description:
      "Một tên trộm tài ba chuyên lấy cắp bí mật từ tiềm thức người khác trong những giấc mơ. Nhiệm vụ cuối cùng của anh ta là cài cắm một ý tưởng - Inception.",
    posterUrl: "https://image.tmdb.org/t/p/w500/ljsZTbVsrQSqZgWeep2B1QiDKuh.jpg",
    backdropUrl: "https://image.tmdb.org/t/p/original/s3TBrRGB1iav7gFOCNx3H31MoES.jpg",
    trailerUrl: "https://www.youtube.com/embed/YoHD9XEInc0",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
    releaseYear: 2010,
    duration: 148,
    rating: 8.8,
    director: "Christopher Nolan",
    featured: false,
    trending: true,
    views: 280000,
    genres: ["hanh-dong", "khoa-hoc-vien-tuong", "tam-ly"],
    cast: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Ellen Page", "Tom Hardy", "Ken Watanabe"],
  },
  {
    title: "The Lion King",
    originalTitle: "The Lion King",
    description:
      "Simba là sư tử hoàng gia sẽ kế vị cha. Nhưng sau khi cha mất, Simba bỏ trốn. Hành trình trở về và đứng lên của Simba là câu chuyện về lòng dũng cảm và trách nhiệm.",
    posterUrl: "https://image.tmdb.org/t/p/w500/sKCr78MXSLixwmZ8DyJLrpMsd15.jpg",
    backdropUrl: "https://image.tmdb.org/t/p/original/1TUg5pO1VZ4B0Q1amk3OlXvlpXV.jpg",
    trailerUrl: "https://www.youtube.com/embed/GibiNy4d4gc",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTIReview.mp4",
    releaseYear: 1994,
    duration: 88,
    rating: 8.5,
    director: "Roger Allers, Rob Minkoff",
    featured: false,
    trending: false,
    views: 145000,
    genres: ["hoat-hinh", "phieu-luu", "tinh-cam"],
    cast: ["Matthew Broderick", "Jeremy Irons", "James Earl Jones", "Moira Kelly"],
  },
  {
    title: "Joker",
    originalTitle: "Joker",
    description:
      "Arthur Fleck, một nghệ sĩ hài thất bại ở Gotham, dần dần trượt vào cuộc sống tội phạm và điên loạn, trở thành Joker huyền thoại trong câu chuyện gốc đầy ám ảnh.",
    posterUrl: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
    backdropUrl: "https://image.tmdb.org/t/p/original/n6bUvigpRFqSwmPp1m2YADdbRBc.jpg",
    trailerUrl: "https://www.youtube.com/embed/zAGVQLHvwOY",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4",
    releaseYear: 2019,
    duration: 122,
    rating: 8.5,
    director: "Todd Phillips",
    featured: false,
    trending: true,
    views: 198000,
    genres: ["toi-pham", "tam-ly", "kinh-di"],
    cast: ["Joaquin Phoenix", "Robert De Niro", "Zazie Beetz", "Frances Conroy"],
  },
  {
    title: "Spider-Man: No Way Home",
    originalTitle: "Spider-Man: No Way Home",
    description:
      "Peter Parker nhờ Doctor Strange tạo phép thuật để thế giới quên mình là Spider-Man. Khi phép thuật trục trặc, các kẻ phản diện từ các vũ trụ song song ùa đến.",
    posterUrl: "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",
    backdropUrl: "https://image.tmdb.org/t/p/original/14QbnygCuTO0vl7CAFmPf1fgZfV.jpg",
    trailerUrl: "https://www.youtube.com/embed/JfVOs4VSpmA",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    releaseYear: 2021,
    duration: 148,
    rating: 8.3,
    director: "Jon Watts",
    featured: true,
    trending: true,
    views: 320000,
    genres: ["hanh-dong", "khoa-hoc-vien-tuong", "phieu-luu"],
    cast: ["Tom Holland", "Zendaya", "Benedict Cumberbatch", "Andrew Garfield", "Tobey Maguire"],
  },
  {
    title: "Everything Everywhere All at Once",
    originalTitle: "Everything Everywhere All at Once",
    description:
      "Một chủ tiệm giặt ủi người Mỹ gốc Hoa tên Evelyn phải kết nối với những phiên bản song song của bản thân mình để cứu thế giới, đồng thời hàn gắn mối quan hệ với con gái.",
    posterUrl: "https://image.tmdb.org/t/p/w500/w3LxiVYdWWRvEVdn5RYq6jIqkb1.jpg",
    backdropUrl: "https://image.tmdb.org/t/p/original/ss0Os3uWJfQAENILHZUdX8Tt1OC.jpg",
    trailerUrl: "https://www.youtube.com/embed/wxN1T1uxQ2g",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    releaseYear: 2022,
    duration: 139,
    rating: 7.8,
    director: "Daniel Kwan, Daniel Scheinert",
    featured: false,
    trending: true,
    views: 88000,
    genres: ["hanh-dong", "khoa-hoc-vien-tuong", "hai-huoc"],
    cast: ["Michelle Yeoh", "Ke Huy Quan", "Jamie Lee Curtis", "Stephanie Hsu"],
  },
  {
    title: "Top Gun: Maverick",
    originalTitle: "Top Gun: Maverick",
    description:
      "Sau hơn 30 năm phục vụ, Pete 'Maverick' Mitchell vẫn ở đó, nhưng lần này là để huấn luyện thế hệ phi công TOPGUN mới cho một nhiệm vụ nguy hiểm.",
    posterUrl: "https://image.tmdb.org/t/p/w500/62HCnUTHjWKXzp6173bplx2Cnpk.jpg",
    backdropUrl: "https://image.tmdb.org/t/p/original/AkB0FiZsNqHmSnqVkBiPVh7Agz0.jpg",
    trailerUrl: "https://www.youtube.com/embed/qSqVVswa420",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    releaseYear: 2022,
    duration: 131,
    rating: 8.3,
    director: "Joseph Kosinski",
    featured: true,
    trending: true,
    views: 275000,
    genres: ["hanh-dong", "tam-ly"],
    cast: ["Tom Cruise", "Miles Teller", "Jennifer Connelly", "Jon Hamm", "Glen Powell"],
  },
  {
    title: "The Shawshank Redemption",
    originalTitle: "The Shawshank Redemption",
    description:
      "Andy Dufresne bị kết án oan hai vụ giết người và phải thụ án tại nhà tù Shawshank. Tình bạn giữa Andy và Red, cùng niềm hy vọng, trở thành điểm sáng trong bóng tối.",
    posterUrl: "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg",
    backdropUrl: "https://image.tmdb.org/t/p/original/kXfqcdQKsToO0OUXHcrrNCHDBzO.jpg",
    trailerUrl: "https://www.youtube.com/embed/6hB3S9bIaco",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    releaseYear: 1994,
    duration: 142,
    rating: 9.3,
    director: "Frank Darabont",
    featured: false,
    trending: false,
    views: 420000,
    genres: ["tam-ly", "toi-pham"],
    cast: ["Tim Robbins", "Morgan Freeman", "Bob Gunton", "William Sadler"],
  },
];

async function seed() {
  console.log("Seeding database...");

  await db.delete(movieCastTable);
  await db.delete(movieGenresTable);
  await db.delete(moviesTable);
  await db.delete(genresTable);

  console.log("Inserting genres...");
  const insertedGenres = await db.insert(genresTable).values(genres).returning();
  const genreSlugToId: Record<string, number> = {};
  for (const g of insertedGenres) {
    genreSlugToId[g.slug] = g.id;
  }

  console.log("Inserting movies...");
  for (const movie of movies) {
    const { genres: movieGenres, cast, ...movieData } = movie;

    const [inserted] = await db.insert(moviesTable).values(movieData).returning();

    for (const slug of movieGenres) {
      const genreId = genreSlugToId[slug];
      if (genreId) {
        await db.insert(movieGenresTable).values({ movieId: inserted.id, genreId });
      }
    }

    for (let i = 0; i < cast.length; i++) {
      await db.insert(movieCastTable).values({ movieId: inserted.id, name: cast[i], order: i });
    }
  }

  console.log(`Seeded ${movies.length} movies and ${genres.length} genres.`);
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
