// ============================================================
//  PROFILE DATA — edit this file, then reload the page.
//  Text fields can be a plain string (same in both languages)
//  or { en: "...", vi: "..." }.
//  Dates: "YYYY-MM". end: null = present.
//
// ============================================================

const PROFILE = {
  name: "Minh Nguyen",
  avatar: "assets/img/avatar-web.jpg",
  avatarOnCv: true, // default for the CV "Show photo" toggle
  headline: "Senior Mobile Developer",
  stack: ["Flutter", "Android", "iOS", "Unity"],
  location: { en: "Ho Chi Minh City, Vietnam", vi: "TP. Hồ Chí Minh, Việt Nam" },
  email: "minhnguyen.shell@gmail.com",
  phone: "0972 779 941",
  website: "https://minhmark123123.github.io/profile/",
  linkedin: "https://www.linkedin.com/in/minh-nguyen-05226011a",
  github: "https://github.com/MinhMark123123",

  summary: {
    en:
      "Senior Mobile Developer with 10+ years of experience (since 2014) across Flutter, native Android (Kotlin) and iOS. " +
      "Led the Mobile Platform Team at OneMount Group (VinID) and the mobile team at Vietlink. " +
      "Experienced in architecting large-scale apps with Clean Architecture, modularization, monorepo (Melos) and multi-repo setups. " +
      "Most recently built FX and crypto trading apps for Japanese clients (SBI FX, OANDA, Coincheck), owning the order modules, " +
      "and an AI-powered test automation project (Python, Maestro). " +
      "Open to senior mobile engineering and mobile lead roles.",
    vi:
      "Senior Mobile Developer với hơn 10 năm kinh nghiệm (từ 2014) trên Flutter, Android native (Kotlin) và iOS. " +
      "Từng lead Mobile Platform Team tại OneMount Group (VinID) và team mobile tại Vietlink. " +
      "Có kinh nghiệm xây dựng kiến trúc ứng dụng quy mô lớn: Clean Architecture, module hóa, monorepo (Melos) và multi-repo. " +
      "Gần đây phát triển các ứng dụng giao dịch FX và tiền mã hóa cho khách hàng Nhật Bản (SBI FX, OANDA, Coincheck), phụ trách module đặt lệnh, " +
      "cùng dự án tự động hóa kiểm thử bằng AI (Python, Maestro). " +
      "Sẵn sàng cho các vị trí senior mobile và mobile lead.",
  },

  experience: [
    {
      company: "Guide",
      title: "Senior Mobile Developer",
      start: "2023-03",
      end: null,
      location: "Ho Chi Minh City",
      projects: [
        {
          name: "SBI FX — Mobile Trading",
          desc: {
            en: "FX trading app for Japanese clients (Flutter). Owned the order module and the app base: Clean Architecture design, core modules, monorepo with Melos.",
            vi: "Ứng dụng giao dịch FX cho khách hàng Nhật Bản (Flutter). Phụ trách module đặt lệnh (order) và app base: thiết kế kiến trúc theo Clean Architecture, xây dựng các module core, tổ chức monorepo với Melos.",
          },
        },
        {
          name: "OANDA — Mobile Trading",
          desc: {
            en: "FX trading app for Japanese clients (Flutter). Owned the order module and the app base: Clean Architecture design, core modules, monorepo with Melos.",
            vi: "Ứng dụng giao dịch FX cho khách hàng Nhật Bản (Flutter). Phụ trách module đặt lệnh (order) và app base: thiết kế kiến trúc theo Clean Architecture, xây dựng các module core, tổ chức monorepo với Melos.",
          },
        },
        {
          name: "Coincheck — Mobile Trading",
          desc: {
            en: "Crypto trading app for Japanese clients (native Android & iOS — Jetpack Compose, SwiftUI). Owned the CFD order module.",
            vi: "Ứng dụng giao dịch tiền mã hóa cho khách hàng Nhật Bản (Android & iOS native — Jetpack Compose, SwiftUI). Phụ trách module đặt lệnh CFD.",
          },
        },
        {
          name: { en: "AI Test Automation", vi: "Automation Test với AI" },
          desc: {
            en: "Internal project — AI-powered automated testing for mobile apps (Python, Maestro).",
            vi: "Dự án nội bộ — tự động hóa kiểm thử ứng dụng mobile bằng AI (Python, Maestro).",
          },
        },
      ],
      // Shorter list for the printed CV (SBI FX & OANDA share the same role)
      cvProjects: [
        {
          name: "SBI FX & OANDA — Mobile Trading",
          desc: {
            en: "Two FX trading apps for Japanese clients (Flutter). Owned the order module and the app base: Clean Architecture design, core modules, monorepo with Melos.",
            vi: "Hai ứng dụng giao dịch FX cho khách hàng Nhật Bản (Flutter). Phụ trách module đặt lệnh (order) và app base: thiết kế kiến trúc theo Clean Architecture, xây dựng các module core, tổ chức monorepo với Melos.",
          },
        },
        {
          name: "Coincheck — Mobile Trading",
          desc: {
            en: "Crypto trading app for Japanese clients (native Android & iOS — Jetpack Compose, SwiftUI). Owned the CFD order module.",
            vi: "Ứng dụng giao dịch tiền mã hóa cho khách hàng Nhật Bản (Android & iOS native — Jetpack Compose, SwiftUI). Phụ trách module đặt lệnh CFD.",
          },
        },
        {
          name: { en: "AI Test Automation", vi: "Automation Test với AI" },
          desc: {
            en: "Internal project — AI-powered automated testing for mobile apps (Python, Maestro).",
            vi: "Dự án nội bộ — tự động hóa kiểm thử ứng dụng mobile bằng AI (Python, Maestro).",
          },
        },
      ],
      tech: ["Flutter", "Clean Architecture", "Melos", "Android", "Jetpack Compose", "iOS", "SwiftUI", "Python", "Maestro"],
    },
    {
      company: "Nova ID (NovaLand Group)",
      title: "Senior Mobile Developer",
      start: "2022-07",
      end: "2022-10",
      location: "Ho Chi Minh City",
      projects: [
        {
          name: { en: "Nova ID App — Aqua City Housing Module", vi: "Nova ID App — Module nhà ở Aqua City" },
          desc: {
            en: "Built the housing module for Novaland's Aqua City project in Flutter, embedded into the React Native Nova ID app (Flutter add-to-app); wrote the Flutter ↔ React Native communication bridge.",
            vi: "Phát triển module nhà ở cho dự án Novaland Aqua City bằng Flutter, nhúng vào app Nova ID viết bằng React Native (Flutter add-to-app); viết cầu nối (bridge) giao tiếp giữa Flutter và React Native.",
          },
        },
      ],
      tech: ["Flutter", "Flutter add-to-app", "React Native"],
    },
    {
      company: "Autonomous Inc.",
      title: "Mobile Application Developer",
      start: "2021-03",
      end: "2022-06",
      location: "Ho Chi Minh City",
      projects: [
        {
          name: { en: "Frame — Android App", vi: "Frame — Ứng dụng Android" },
          desc: {
            en: "Developed features for the Android app, working with a Chinese client. Also contributed to the company's Android and Flutter codebases and supported the Git flow, CI/CD and release flow.",
            vi: "Phát triển tính năng cho ứng dụng Android, làm việc với khách hàng Trung Quốc. Đồng thời đóng góp vào codebase Android và Flutter của công ty, hỗ trợ xây dựng Git flow, CI/CD và quy trình release.",
          },
        },
        {
          name: { en: "Mosh — Desktop App", vi: "Mosh — Ứng dụng Desktop" },
          desc: {
            en: "Built the desktop version of the Mosh application with Flutter Desktop: real-time communication over Socket RTC, Agora voice calls and video screen sharing.",
            vi: "Phát triển phiên bản desktop của ứng dụng Mosh bằng Flutter Desktop: giao tiếp thời gian thực qua Socket RTC, gọi thoại bằng Agora và chia sẻ màn hình dạng video.",
          },
        },
        {
          name: { en: "Rove.to — Metaverse VR App", vi: "Rove.to — Ứng dụng Metaverse (VR)" },
          desc: {
            en: "Metaverse application for Oculus (Meta) VR headsets built with Unity; multi-user networking with Photon; lip sync — avatar mouth animation driven by voice volume. Also built the Rove app with Unity and Flutter, setting up its structure and the Flutter ↔ Unity communication bridge. Released; the product has since been discontinued.",
            vi: "Phát triển ứng dụng metaverse trên kính thực tế ảo Oculus (Meta) bằng Unity; kết nối nhiều người dùng với Photon; xây dựng lip sync — đồng bộ animation khẩu hình miệng của avatar theo âm lượng giọng nói. Đồng thời xây dựng app Rove bằng Unity và Flutter, tạo cấu trúc dự án và cầu nối (bridge) giao tiếp giữa Flutter và Unity. Đã phát hành, hiện sản phẩm đã ngừng hoạt động.",
          },
        },
      ],
      tech: ["Android", "Flutter", "Flutter Desktop", "Agora", "CI/CD", "Unity", "C#", "Photon", "Oculus (Meta) VR"],
    },
    {
      company: "OneMount Group (VinID)",
      title: "Mobile Platform Team Leader",
      start: "2019-08",
      end: "2021-03",
      location: "Vietnam",
      projects: [
        {
          name: "VinShop",
          desc: {
            en: "B2B e-commerce platform connecting grocery stores with suppliers. Led the 5-developer Mobile Platform Team on a modular, multi-repo Flutter app; managed App Store and Google Play releases with Bitrise CI/CD.",
            vi: "Nền tảng TMĐT B2B kết nối cửa hàng tạp hóa với nhà cung cấp. Lead Mobile Platform Team (5 developer) phát triển app Flutter module hóa, multi-repo; quản lý release lên App Store và Google Play với Bitrise CI/CD.",
          },
        },
      ],
      tech: ["Flutter", "Modular architecture", "Multi-repo", "Bitrise", "CI/CD"],
    },
    {
      company: "Vietlink",
      title: "Senior Mobile Developer / Team Leader",
      start: "2017-09",
      end: "2019-07",
      location: "Vietnam",
      projects: [
        {
          name: "Tori Tori",
          desc: {
            en: "Point-of-sale (POS) management app, native Android (Kotlin). Led the mobile team.",
            vi: "Ứng dụng quản lý bán hàng (POS), Android native (Kotlin). Lead team mobile của dự án.",
          },
        },
        {
          name: "Coffee Mobike",
          desc: {
            en: "Ordering app for mobile coffee carts with a map of selling points. Flutter — solo developer.",
            vi: "Ứng dụng cho khách hàng đặt đồ uống tại các xe cà phê lưu động, có bản đồ hiển thị các điểm bán. Flutter — phát triển một mình (solo developer).",
          },
        },
        {
          name: "mGift",
          desc: {
            en: "Entertainment and customer loyalty app, native Android (Kotlin). Role: Android developer.",
            vi: "Ứng dụng giải trí và tích điểm khách hàng thân thiết (loyalty), Android native (Kotlin). Vai trò: Android developer.",
          },
        },
      ],
      tech: ["Android", "Kotlin", "Flutter"],
    },
    {
      company: "Dirox",
      title: "Android & Unity Developer",
      start: "2016-04",
      end: "2017-07",
      location: "Vietnam",
      projects: [
        {
          name: "Ksubaka",
          desc: {
            en: "Unity mini-games for the Ksubaka interactive advertising platform, running on advertising screens in Singapore.",
            vi: "Phát triển các mini game Unity cho nền tảng quảng cáo tương tác Ksubaka, chạy trên các màn hình quảng cáo tại Singapore.",
          },
        },
        {
          name: { en: "Android apps", vi: "Ứng dụng Android" },
          desc: {
            en: "Various small Android apps built for company projects.",
            vi: "Phát triển các ứng dụng Android nhỏ theo yêu cầu của công ty.",
          },
        },
      ],
      tech: ["Unity", "C#", "Android"],
    },
    {
      company: "IAV",
      title: "Android Developer",
      start: "2014-10", // ước tính: 1,5 năm trước khi vào Dirox
      end: "2016-03",
      location: "Vietnam",
      projects: [
        {
          name: { en: "Device tracking app", vi: "Ứng dụng theo dõi thiết bị" },
          desc: {
            en: "Android app for locating and tracking devices.",
            vi: "Phát triển ứng dụng Android định vị và theo dõi thiết bị (device tracking).",
          },
        },
      ],
      tech: ["Android"],
    },
  ],

  // Side projects (shown right after Experience)
  openSource: [
    {
      name: "Last Hero — isometric action-RPG for mobile",
      status: { en: "Coming soon", vi: "Sắp ra mắt" },
      desc: {
        en: "Landscape isometric action-RPG for phones, built with Flutter and Flame: 3 classes (Hunter, Warrior, Mage) with skill trees, 4 overworld regions with boss dungeons, enemy AI, equipment and economy systems and 76 quests, running at 60 fps on real devices. CI on GitHub Actions, CD on GitHub Actions with a self-hosted runner.",
        vi: "Game action-RPG góc nhìn isometric (màn hình ngang) cho điện thoại, xây dựng bằng Flutter và Flame: 3 lớp nhân vật (Hunter, Warrior, Mage) với cây kỹ năng, 4 vùng bản đồ kèm dungeon boss, AI quái, hệ thống trang bị và kinh tế cùng 76 nhiệm vụ, chạy 60 fps trên máy thật. CI bằng GitHub Actions, CD bằng GitHub Actions với self-hosted runner.",
      },
      tech: ["Flutter", "Flame", "Dart", "Melos monorepo", "MAAC MVVM", "Code generation", "Firebase", "Crashlytics", "GitHub Actions", "Self-hosted runner", { en: "Localization", vi: "Đa ngôn ngữ" }],
    },
    {
      name: "DocuFill — document auto-fill desktop app",
      desc: {
        en: "Flutter desktop app (Windows) that turns any Word/Excel file into a reusable template: users configure their own fields, then the app fills them in, by hand or extracted automatically from source files (scanned PDFs, Word, Excel), and exports the finished document. Extraction runs online with Gemini or fully offline with a Python engine (OCR, rules learned from the user's past exports, optional local LLM Qwen3-4B via llama.cpp; runs on low-spec office PCs with under 8 GB RAM), with batch drafts processed in the background and low-confidence fields flagged for review.",
        vi: "Ứng dụng desktop Flutter (Windows) biến bất kỳ file Word/Excel nào thành template dùng lại được: người dùng tự cấu hình các trường, ứng dụng điền giá trị (nhập tay hoặc trích xuất tự động từ file nguồn như PDF scan, Word, Excel) và xuất ra tài liệu hoàn chỉnh. Trích xuất online bằng Gemini hoặc hoàn toàn offline bằng engine Python (OCR, học luật từ lịch sử xuất của người dùng, tùy chọn LLM local Qwen3-4B qua llama.cpp; dùng được trên máy văn phòng cấu hình thấp, RAM dưới 8 GB), hỗ trợ bản nháp hàng loạt xử lý ở nền và đánh dấu trường có độ tin cậy thấp để người dùng duyệt.",
      },
      tech: ["Flutter", "Windows desktop", "Melos monorepo", "MVVM", "GetIt", "GoRouter", "Isar", "Gemini", "Python", "PP-OCR", "VietOCR", "ONNX", "llama.cpp (Qwen3-4B)", "PyInstaller", "Inno Setup"],
    },
    {
      name: "MAAC — Flutter MVVM framework",
      link: "https://github.com/MinhMark123123/maac",
      pub: "https://pub.dev/packages/maac_mvvm",
      desc: {
        en: "Open-source MVVM framework for Flutter, inspired by Android architecture, with lifecycle-aware ViewModels, reactive bindings and code generation. Organized as a Melos monorepo of 6 packages, covered by unit and widget tests (Mockito). Published on pub.dev (MIT).",
        vi: "Framework MVVM mã nguồn mở cho Flutter, lấy cảm hứng từ kiến trúc Android, gồm ViewModel theo vòng đời, binding dữ liệu reactive và sinh code. Tổ chức monorepo bằng Melos với 6 package, có unit test và widget test (Mockito). Phát hành trên pub.dev (MIT).",
      },
      packages: [
        { name: "maac_mvvm", desc: { en: "Core MVVM & lifecycle", vi: "Lõi MVVM & vòng đời" } },
        { name: "maac_mvvm_annotation", desc: { en: "Declarative binding annotations", vi: "Annotation khai báo binding" } },
        { name: "maac_mvvm_generator", desc: { en: "Boilerplate code generator", vi: "Sinh code tự động" } },
        { name: "maac_mvvm_with_get_it", desc: { en: "GetIt dependency injection", vi: "Tích hợp GetIt (DI)" } },
        { name: "maac_mvvm_with_riverpod", desc: { en: "Riverpod integration", vi: "Tích hợp Riverpod" } },
        { name: "maac_workflow", desc: { en: "Step pipelines with rollback, cancellation & concurrency", vi: "Pipeline nhiều bước có rollback, hủy & chạy song song" } },
      ],
    },
  ],

  education: [
    {
      school: { en: "VNUHCM – University of Science", vi: "ĐH Khoa học Tự nhiên – ĐHQG TP.HCM" },
      degree: { en: "College Diploma in Information Technology", vi: "Cao đẳng Công nghệ thông tin" },
      start: "2010",
      end: "2013",
    },
  ],

  skills: [
    { group: "Mobile", items: ["Flutter", "Dart", "Android (Kotlin, Jetpack Compose)", "iOS (Swift, SwiftUI)", "React Native bridge", "Flutter add-to-app"] },
    { group: { en: "Architecture", vi: "Kiến trúc" }, items: ["MVVM", "Clean Architecture", "Modular architecture", "Monorepo (Melos)", "Multi-repo", "Code generation", "GetIt", "Riverpod"] },
    { group: { en: "Testing & Automation", vi: "Kiểm thử & Tự động hóa" }, items: [{ en: "Unit & widget testing", vi: "Unit test & widget test" }, "Mockito", "Maestro", "Python", { en: "AI-powered test automation", vi: "Tự động hóa kiểm thử bằng AI" }, "CI/CD (Bitrise, GitHub Actions)"] },
    { group: "Game / VR", items: ["Unity", "C#", "Flame", "Photon", "Oculus (Meta) VR"] },
    { group: { en: "Domains", vi: "Lĩnh vực" }, items: [{ en: "FX & crypto trading", vi: "Giao dịch FX & tiền mã hóa" }, { en: "B2B e-commerce", vi: "TMĐT B2B" }, "POS", "Loyalty", "Proptech"] },
    { group: { en: "Languages", vi: "Ngôn ngữ" }, items: [{ en: "Vietnamese (native)", vi: "Tiếng Việt (bản ngữ)" }, { en: "English (basic communication)", vi: "Tiếng Anh (giao tiếp cơ bản)" }] },
  ],
};
