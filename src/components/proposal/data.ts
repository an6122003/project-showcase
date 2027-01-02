import { channels } from '../channels';
import { kolProfile } from '../kol/data';
import { formatNumber } from '../kol/motion';

/** The day the totals were read. The detailed charts come from the studio of each platform, and name their own dates. */
export const updated = '02/01/2027';

export const mail = (subject = 'Booking collaboration với An À Ha') => `mailto:${kolProfile.email}?subject=${encodeURIComponent(subject)}`;

const followersOn = (platform: string) => channels.find(channel => channel.platform === platform)!.followers;

export const hero = {
  folder: 'Hồ sơ hợp tác 2027',
  intro: 'Mình là An. Mình biến những chủ đề AI và công nghệ khá “khó nhằn” thành nội dung dễ hiểu, có trải nghiệm thật và đủ thú vị để người xem muốn xem đến cuối.',
  role: 'Tech & AI Creator',
  bubble: 'AI khó? Mình làm nó dễ hiểu hơn.',
  papers: [
    { value: '1,25 triệu', label: 'lượt xem YouTube' },
    { value: '1,1 triệu', label: 'lượt xem TikTok trong 365 ngày' },
  ],
};

export const numbers = {
  growth: 'Từ tháng 7/2026 đến nay, số người đăng ký YouTube tăng gấp đôi, follower Instagram tăng gần gấp 5.',
  views: [
    { value: 1250424, label: 'lượt xem YouTube', note: 'Toàn thời gian' },
    { value: 1050091, label: 'lượt xem TikTok', note: '365 ngày đến 24/07/2026' },
  ],
};

/** `name` is there for a logo that is only a symbol. */
export const partners = [
  { name: 'Phong Vũ', logo: '/proposal/brands/phong-vu.webp', size: 'w-[8.6rem]' },
  { name: 'GIGABYTE', logo: '/proposal/brands/gigabyte.svg', size: 'w-[8.6rem]' },
  { name: 'Manus AI', logo: '/proposal/brands/manus-ai.svg', size: 'w-9', isSymbol: true },
  { name: 'VPSTTT', logo: '/proposal/brands/vpsttt.webp', size: 'w-[8.2rem]' },
  { name: 'Fotocaja', logo: '/proposal/brands/fotocaja.svg', size: 'w-9', isSymbol: true },
];

export const videos = [
  { title: '1 GPU chạy AI cho cả team?', about: 'AI local', cover: 'gpu-team', id: 'mA2goJdfilE' },
  { title: 'Claude Code miễn phí với AI local', about: 'Workflow', cover: 'claude-local', id: 'stV3KITP_-g' },
  { title: '32GB VRAM mạnh tới đâu?', about: 'Benchmark', cover: 'llm-32gb', id: 'HXo1R-CoNKw' },
  { title: 'GPU chuyên chạy Local AI', about: 'Phần cứng', cover: 'amd-r9700', id: 'L8IvKFox44Q' },
  { title: 'App chỉnh ảnh miễn phí đáng thử', about: 'Tool miễn phí', cover: 'fotocaja', id: 'Ejfsfv1-NeU' },
  { title: 'Motion graphics bằng AI', about: 'Sáng tạo với AI', cover: 'remotion', id: '3kknHUL7tGw' },
];

/** Every kind of content, behind a question that An made a video about. */
export const angles = [
  {
    question: 'Google đang tự huỷ trong kỷ nguyên hậu AI Search?',
    name: 'AI dễ hiểu',
    text: 'Giải thích tin mới, mô hình và tính năng AI bằng ngôn ngữ đời thường, không “ném” thuật ngữ vào người xem.',
    art: 'bulb',
    tone: 'bg-kol-butter',
  },
  {
    question: '1 GPU có gánh AI cho cả team 10 người không?',
    name: 'AI local & phần cứng',
    text: 'Test GPU, VRAM và LLM bằng tình huống thật để trả lời câu hỏi: cấu hình này thực sự làm được gì?',
    art: 'chip',
    tone: 'bg-kol-sky',
  },
  {
    question: 'Những app và repo bạn ước gì mình biết sớm hơn',
    name: 'Tool & repo đáng thử',
    text: 'Khám phá công cụ miễn phí, repo mã nguồn mở và workflow giúp người xem tiết kiệm thời gian ngay lập tức.',
    art: 'toolbox',
    tone: 'bg-kol-pink',
  },
  {
    question: '32GB VRAM chạy Local LLM mạnh tới đâu?',
    name: 'Product review',
    text: 'Trải nghiệm sản phẩm như một người dùng thật: có demo, có giới hạn, có ngữ cảnh sử dụng rõ ràng.',
    art: 'camera',
    tone: 'bg-kol-mint',
  },
  {
    question: 'Làm YouTube khó hơn mình tưởng…',
    name: 'POV & nghề nghiệp',
    text: 'Góc nhìn thẳng thắn về nghề công nghệ, creator life và những thay đổi AI đang tạo ra trong công việc.',
    art: 'coffee',
    tone: 'bg-kol-lilac',
  },
];

export const reasons = [
  { name: 'Hiểu sản phẩm trước khi kể', text: 'Mình dành thời gian test và hiểu logic sản phẩm để thông tin vừa đúng, vừa có góc nhìn riêng.' },
  { name: 'Kể chuyện rõ và có hook', text: 'Mỗi video bắt đầu từ câu hỏi người xem thật sự quan tâm, rồi dẫn họ tới câu trả lời dễ nhớ.' },
  { name: 'Demo thật, không đọc spec', text: 'Ưu tiên screen-record, benchmark và tình huống sử dụng thực tế thay cho một danh sách tính năng.' },
  { name: 'Cân bằng brand và audience', text: 'Thông điệp thương hiệu được tích hợp tự nhiên, minh bạch và vẫn giữ đúng cách nói của kênh.' },
];

export type Part = {
  label: string;
  /** In percent of the whole. */
  value: number;
  /** Shown in place of the number. */
  text?: string;
};

const YT_TO = '25/07/2026';
export const youtube = {
  title: '1,25 triệu lượt xem, gấp\u00a02,6\u00a0lần so với tháng\u00a07/2026.',
  text: `Tổng lượt xem và số nội dung được cập nhật ngày ${updated}. Các biểu đồ về hành vi xem, nguồn truy cập và khán giả lấy từ YouTube Studio đến ngày ${YT_TO}.`,
  formats: {
    title: '63,3% lượt xem đến từ Shorts',
    note: `Toàn thời gian, đến ${updated}`,
    parts: [{ label: 'Shorts', value: 63.3 }, { label: 'Video dài', value: 36.6 }, { label: 'Phát trực tiếp', value: 0.1, text: 'dưới 0,1%' }],
  },
  published: {
    title: '89 nội dung đang công khai trên kênh',
    note: `Đến ${updated}, mỗi ô là một nội dung`,
    parts: [{ label: 'Shorts', value: 66 }, { label: 'Video dài', value: 19 }, { label: 'Phát trực tiếp', value: 4 }],
  },
  sources: {
    title: 'Hơn một nửa lượt xem đến từ tìm kiếm',
    note: `Nguồn lưu lượng truy cập, đến ${YT_TO}`,
    parts: [
      { label: 'YouTube Tìm kiếm', value: 52.8 },
      { label: 'Các tính năng duyệt xem', value: 12.7 },
      { label: 'Trang video ngắn', value: 10.5 },
      { label: 'Video đề xuất', value: 9.9 },
      { label: 'Các trang của kênh', value: 4.2 },
      { label: 'Khác', value: 9.9 },
    ],
  },
  funnel: {
    title: 'Từ lượt hiển thị đến giờ xem',
    note: `01/10/2018 đến ${YT_TO}`,
    steps: [
      { value: '3,8M', label: 'lượt hiển thị hình thu nhỏ' },
      { value: '7,5%', label: 'tỷ lệ nhấp' },
      { value: '286,9K', label: 'lượt xem từ hiển thị' },
      { value: '9,7K', label: 'giờ xem' },
    ],
    facts: [
      { value: '45,9%', label: 'lượt hiển thị đến từ YouTube đề xuất' },
      { value: '2:01', label: 'thời lượng xem trung bình' },
    ],
  },
  typical: {
    title: 'Mỗi video dài thường có 590 đến 2,5K lượt xem',
    note: `Lượt xem thông thường trong 28 ngày đầu tiên, đến ${YT_TO}`,
    top: 3000,
    ticks: [{ at: 0, label: '0' }, { at: 1000, label: '1K' }, { at: 2000, label: '2K' }, { at: 3000, label: '3K' }],
    rows: [{ label: 'Shorts', from: 1000, to: 1500, text: '1K–1,5K' }, { label: 'Video dài', from: 590, to: 2500, text: '590–2,5K' }],
  },
  formatsOfReturning: {
    title: '83% người xem cũ chỉ xem video dài',
    note: `Người xem các định dạng, 28 ngày đến ${YT_TO}`,
    parts: [{ label: 'Chỉ Shorts', value: 12 }, { label: 'Chỉ video dài', value: 83 }, { label: 'Xem cả hai', value: 5 }],
  },
  gender: {
    title: '91,4% khán giả là nam',
    note: `Theo số lượt xem, đến ${YT_TO}`,
    parts: [{ label: 'Nam', value: 91.4 }, { label: 'Nữ', value: 8.6 }],
  },
  age: {
    title: '79,7% khán giả ở độ tuổi 18–34',
    note: `Theo số lượt xem, đến ${YT_TO}`,
    strong: ['18–24', '25–34'],
    parts: [
      { label: '13–17', value: 0.8 },
      { label: '18–24', value: 28.1 },
      { label: '25–34', value: 51.6 },
      { label: '35–44', value: 17.3 },
      { label: '45–54', value: 2.2 },
      { label: '55–64', value: 0.1 },
      { label: '65+', value: 0 },
    ],
  },
};

const TT_TO = '24/07/2026';
export const tiktok = {
  title: '1,1 triệu lượt xem trong 365 ngày, 97,4% đến từ khám phá.',
  text: `Khả năng tiếp cận người xem mới, hành vi khám phá nội dung và chân dung khán giả trên TikTok của An. Hồ sơ cập nhật ngày ${updated}, các biểu đồ tính đến ngày ${TT_TO}.`,
  profile: [
    { value: formatNumber(followersOn('TikTok')), label: 'người theo dõi' },
    { value: '66,8K', label: 'lượt thích trên hồ sơ' },
    { value: '349', label: 'đang theo dõi' },
  ],
  months: {
    title: 'Cao nhất là tháng 12 với 242,1K lượt xem',
    note: `Lượt xem video theo tháng, 25/07/2025 đến ${TT_TO}`,
    peak: 'Ngày cao nhất là 14/12 với 41.089 lượt xem.',
    parts: [
      { label: '25–31/7', value: 2458, text: '2,5K' },
      { label: 'T8', value: 13087, text: '13,1K' },
      { label: 'T9', value: 24967, text: '25K' },
      { label: 'T10', value: 18677, text: '18,7K' },
      { label: 'T11', value: 219934, text: '219,9K' },
      { label: 'T12', value: 242113, text: '242,1K' },
      { label: 'T1', value: 119288, text: '119,3K' },
      { label: 'T2', value: 62894, text: '62,9K' },
      { label: 'T3', value: 77644, text: '77,6K' },
      { label: 'T4', value: 42164, text: '42,2K' },
      { label: 'T5', value: 72225, text: '72,2K' },
      { label: 'T6', value: 86608, text: '86,6K' },
      { label: '1–24/7', value: 68032, text: '68K' },
    ],
  },
  totals: [
    { value: 1050091, label: 'lượt xem video' },
    { value: 29798, label: 'lượt thích' },
    { value: 6499, label: 'lượt xem hồ sơ' },
    { value: 2638, label: 'lượt chia sẻ' },
    { value: 1396, label: 'bình luận' },
  ],
  sources: {
    title: '97,4% lượt xem đến từ khám phá',
    note: 'Mục Dành cho bạn và Tìm kiếm cộng lại',
    parts: [
      { label: 'Dành cho bạn', value: 68.6 },
      { label: 'Tìm kiếm', value: 28.8 },
      { label: 'Hồ sơ cá nhân', value: 2.3 },
      { label: 'Đang theo dõi', value: 0.2 },
      { label: 'Âm thanh', value: 0 },
    ],
  },
  viewers: {
    title: 'Khoảng 58% là người xem mới',
    note: `1,3M người xem trong 365 ngày đến ${TT_TO}`,
    text: 'Tín hiệu tốt cho các chiến dịch cần mở rộng độ nhận biết.',
    parts: [{ label: 'Người xem mới', value: 58, text: '757,6K' }, { label: 'Đã xem An trước đó', value: 42, text: 'khoảng 42%' }],
  },
  gender: {
    title: '76% khán giả là nam',
    note: 'Phân bổ người xem',
    parts: [{ label: 'Nam', value: 76 }, { label: 'Nữ', value: 24 }],
  },
  age: {
    title: '70,7% khán giả ở độ tuổi 25–44',
    note: 'Nhóm tuổi tự khai báo',
    strong: ['25–34', '35–44'],
    parts: [
      { label: '18–24', value: 20.9 },
      { label: '25–34', value: 43.4 },
      { label: '35–44', value: 27.3 },
      { label: '45–54', value: 6.3 },
      { label: '55+', value: 2.1 },
    ],
  },
  places: {
    title: 'Người xem ở Việt Nam và nhiều nước khác',
    note: 'Xếp theo thứ tự TikTok hiển thị',
    names: ['Việt Nam', 'Nhật Bản', 'Hoa Kỳ', 'Úc', 'Campuchia', 'Hàn Quốc', 'Canada', 'Thái Lan', 'Đài Loan', 'Malaysia', 'Khác'],
  },
  activeTime: {
    title: 'Follower hoạt động nhiều nhất lúc 0 giờ',
    note: '7 ngày gần nhất, tính đến 25/07/2026',
  },
};

export const meta = {
  title: 'Kênh mới, nhưng nội dung đã đi xa hơn tệp follower hiện có.',
  text: `Reels là động lực tăng trưởng chính, còn phần lớn lượt xem đến từ người chưa theo dõi. Số follower cập nhật ngày ${updated}, các biểu đồ tính đến tháng 7/2026.`,
  instagram: {
    note: 'Số liệu đến 07/2026',
    followers: followersOn('Instagram'),
    totals: [
      { value: 30991, label: 'lượt xem' },
      { value: 17158, label: 'tài khoản tiếp cận' },
      { value: 1615, label: 'lượt tương tác' },
      { value: 884, label: 'tài khoản tương tác' },
    ],
    views: {
      title: '90,8% lượt xem đến từ người chưa theo dõi',
      note: 'Trong 30.991 lượt xem',
      parts: [{ label: 'Chưa theo dõi', value: 90.8 }, { label: 'Follower', value: 9.2 }],
      types: [{ label: 'Reels', value: 93.6 }, { label: 'Stories', value: 6.2 }, { label: 'Posts', value: 0.2 }],
    },
    interactions: {
      title: '68% tương tác đến từ người chưa theo dõi',
      note: 'Trong 1.615 lượt tương tác',
      parts: [{ label: 'Chưa theo dõi', value: 68 }, { label: 'Follower', value: 32 }],
      types: [{ label: 'Reels', value: 97.2 }, { label: 'Stories', value: 2.5 }, { label: 'Posts', value: 0.3 }],
    },
    hours: {
      title: 'Follower hoạt động nhiều nhất lúc 6 giờ',
      note: 'Số follower đang hoạt động, giờ địa phương',
      strong: ['6h'],
      parts: [
        { label: '0h', value: 117 },
        { label: '3h', value: 119 },
        { label: '6h', value: 132 },
        { label: '9h', value: 92 },
        { label: '12h', value: 45 },
        { label: '15h', value: 69 },
        { label: '18h', value: 119 },
        { label: '21h', value: 125 },
      ],
    },
    top: {
      title: 'Nội dung nổi bật',
      note: '5 nội dung có hiệu suất cao nhất',
      lists: [
        { name: 'Theo lượt xem', rows: [{ date: '06/05', value: '6,2K' }, { date: '10/06', value: '5,6K' }, { date: '25/05', value: '3K' }, { date: '19/07', value: '2K' }, { date: '30/05', value: '1,9K' }] },
        { name: 'Theo tương tác', rows: [{ date: '06/05', value: '298' }, { date: '10/06', value: '254' }, { date: '25/05', value: '169' }, { date: '19/07', value: '99' }, { date: '06/06', value: '87' }] },
      ],
    },
    profile: {
      title: '541 hoạt động trên hồ sơ',
      note: 'Người xem mở hồ sơ hoặc link của An',
      parts: [{ label: 'Lượt truy cập hồ sơ', value: 524 }, { label: 'Lượt nhấp link bên ngoài', value: 17 }],
    },
  },
  facebook: {
    note: '28/04 đến 26/07/2026, 90 ngày',
    followers: followersOn('Facebook Page'),
    totals: [
      { value: '5.861', label: 'lượt xem' },
      { value: '2.212', label: 'lượt xem 3 giây' },
      { value: '306', label: 'lượt xem 1 phút' },
      { value: '18g 44p', label: 'thời gian xem' },
    ],
    views: {
      title: '94,7% lượt xem đến từ người chưa theo dõi',
      note: 'Trong 5.861 lượt xem',
      parts: [{ label: 'Chưa theo dõi', value: 94.7 }, { label: 'Follower', value: 5.3 }],
    },
    types: {
      title: '98,2% lượt xem đến từ Reels',
      note: 'Theo loại nội dung',
      parts: [{ label: 'Reels', value: 98.2 }, { label: 'Nội dung khác', value: 1 }, { label: 'Ảnh', value: 0.8 }],
    },
  },
};

export const forms = {
  text: 'Brand và agency có thể lựa chọn định dạng phù hợp với mục tiêu, nền tảng và bối cảnh triển khai.',
  items: [
    {
      name: 'Video ngắn (9:16)',
      where: 'TikTok, Reels, Shorts',
      text: 'Video dọc tối đa 180 giây, được xây dựng theo hành vi xem nhanh trên từng nền tảng.',
      includes: ['Ý tưởng và kịch bản riêng', 'Có thể đăng chéo đa nền tảng'],
      art: 'tripod',
      tone: 'bg-kol-butter',
    },
    {
      name: 'Video dài (16:9)',
      where: 'YouTube, Facebook',
      text: 'Video ngang để review, hướng dẫn, phân tích hoặc kể câu chuyện sản phẩm có chiều sâu.',
      includes: ['Hands-on test và demo thực tế', 'Phù hợp với nội dung cần giải thích kỹ'],
      art: 'camera',
      tone: 'bg-kol-pink',
    },
    {
      name: 'Speaker & Workshop',
      where: 'Sự kiện, nội bộ, cộng đồng',
      text: 'Tham gia với vai trò diễn giả, host hoặc người hướng dẫn cho chủ đề AI, công nghệ và sáng tạo nội dung.',
      includes: ['Talk, panel hoặc workshop thực hành', 'Nội dung điều chỉnh theo người tham dự'],
      art: 'mic',
      tone: 'bg-kol-mint',
    },
    {
      name: 'Sử dụng hình ảnh',
      where: 'Booking, quảng cáo, truyền thông',
      text: 'Cấp quyền sử dụng hình ảnh và nội dung của An À Ha trên các kênh truyền thông của thương hiệu.',
      includes: ['Phạm vi và thời hạn theo thỏa thuận', 'Có thể kết hợp sản xuất nội dung riêng'],
      art: 'frame',
      tone: 'bg-kol-lilac',
    },
  ],
};

export const steps = [
  { name: 'Nhận brief', text: 'Mục tiêu, sản phẩm, timeline và KPI ưu tiên.' },
  { name: 'Chốt góc kể', text: 'Insight người xem, hook và format phù hợp nhất.' },
  { name: 'Sản xuất', text: 'Script, quay, edit và kiểm tra thông tin kỹ thuật.' },
  { name: 'Duyệt và đăng', text: 'Brand duyệt nội dung theo timeline đã thống nhất.' },
  { name: 'Báo cáo', text: 'Tổng hợp kết quả và đề xuất tối ưu vòng tiếp theo.' },
];

export const contact = {
  title: 'Có một sản phẩm công nghệ đáng để kể? Mình cùng làm nó dễ hiểu hơn.',
  text: 'Gửi An brief, mục tiêu và timeline dự kiến. Mình sẽ phản hồi trong 1–2 ngày làm việc với content angle và phạm vi phù hợp.',
  place: 'TP. Hồ Chí Minh, Việt Nam',
};
