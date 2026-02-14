"use client";

import { motion, useScroll, useTransform, Variants, useSpring } from "framer-motion";
import {
  Star,
  Calendar,
  TrendingUp,
  Quote,
  Play,
  Heart,
  Sparkles,
  Camera,
  ExternalLink,
  MessageCircle,
  Repeat,
  ThumbsUp,
  Share2,
  Film,
} from "lucide-react";
import { useRef, useState, useEffect } from "react";

// 电影数据
const movieData = {
  title: "ほどなく、",
  titleEn: "HODONAKU",
  subtitle: "お別れです",
  releaseDate: "2026年2月6日",
  cast: [
    {
      name: "浜辺美波",
      role: "清水美空 役",
      description:
        "葬儀会社『坂東会馆』的实习生。拥有能听到死者声音的特殊能力，以此慰藉家属。",
      image: "/img/hamabe.jpg",
    },
    {
      name: "目黒蓮",
      role: "漆原礼二 役",
      description:
        "葬仪社的高级策划人，也是美空的导师。性格沉稳专业，内心却隐藏着对故人的深切思念。",
      image: "/img/meguro.jpg",
    },
    {
      name: "北村匠海",
      role: "柳沢亮太 役",
      description:
        "遭遇突发事故失去妻儿的悲伤丈夫。通过美空的引导，最终与逝去的家人达成了心灵的和解。",
      image: "",
    },
    {
      name: "新木優子",
      role: "漆原遥 役",
      description:
        "漆原礼二深爱的亡妻。她的离去是漆原心中永远的痛，也是他从事葬仪工作的原动力。",
      image: "",
    },
    {
      name: "森田望智",
      role: "赤坂阳子 役",
      description:
        "葬仪社的前辈职员。性格开朗，是美空在职场中最坚实的后盾。",
      image: "",
    },
    {
      name: "志田未来",
      role: "久保田理恵 役",
      description:
        "失去了幼女的母亲。在极度悲伤中，通过美空的特殊能力感受到了女儿最后的告别。",
      image: "",
    },
    {
      name: "光石研",
      role: "坂東稔 役",
      description:
        "『坂東会馆』的社长。看透生死，默默守护着这群在告别第一线工作的年轻人。",
      image: "",
    },
  ],
  reviews: [
    {
      source: "Filmarks",
      rating: 4.5,
      maxRating: 5,
      comment:
        "想像を絶する余韻。静かに、心に響く物語。",
    },
    {
      source: "映画.com",
      rating: 4.2,
      maxRating: 5,
      comment:
        "浜辺美波の演技が光る。涙では語り尽くせない感情が画面から溢れている。",
    },
    {
      source: "Yahoo!映画",
      rating: 4.3,
      maxRating: 5,
      comment:
        "美しい映像と丁寧な演出。看完後、余韻がしばらく消えなかった。",
    },
  ],
};

// Twitter/X 虚拟推文数据
const tweets = [
  {
    id: 1,
    user: {
      name: "映画『ほどなく、お別れです』公式",
      handle: "@hodonaku_movie",
      avatar: "/img/bts3.jpg",
    },
    content: "🎬 本日解禁！『ほどなく、お別れです』特報映像解禁💫\n\n浜辺美波さん × 目黒蓮さん主演\n新たな物語が、始まります。\n\n2026.2.6 全国公開敬请期待！\n\n#ほどなくお別れです #浜辺美波 #目黒蓮",
    time: "2時間前",
    likes: 12847,
    retweets: 3421,
    replies: 892,
  },
  {
    id: 2,
    user: {
      name: "映画『ほどなく、お別れです』公式",
      handle: "@hodonaku_movie",
      avatar: "/img/bts3.jpg",
    },
    content: "🌸 撮影現場より💐\n\n「このシーン、美空はどう感じるだろう」\n浜辺さん、目黒さんと何度も意見を交わしながら、最高の表情を引き出してくれました。\n\n撮影は温かく、そして深い絆で結ばれていました。",
    time: "5時間前",
    likes: 8923,
    retweets: 2156,
    replies: 534,
  },
  {
    id: 3,
    user: {
      name: "映画『ほどなく、お別れです』公式",
      handle: "@hodonaku_movie",
      avatar: "/img/bts3.jpg",
    },
    content: "📢 キャスト発表🎉\n\n北村匠海さん、志田未来さん、新木優子さん、中村倫也さんの出演が決定！\n\n豪華俳優陣が彩る、忘れられない物語。\nどうぞお楽しみに！",
    time: "1日前",
    likes: 15632,
    retweets: 4532,
    replies: 1203,
  },
];

// 动画变体
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] },
  },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] },
  },
};

// 蒲公英/樱花粒子组件
function FloatingParticles() {
  const [particles, setParticles] = useState<Array<{
    id: number;
    x: number;
    y: number;
    size: number;
    duration: number;
    delay: number;
    opacity: number;
  }>>([]);

  useEffect(() => {
    const newParticles = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: -10 + Math.random() * -20,
      size: 3 + Math.random() * 8,
      duration: 15 + Math.random() * 20,
      delay: Math.random() * 10,
      opacity: 0.1 + Math.random() * 0.25,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute"
          style={{
            left: `${particle.x}%`,
            width: particle.size,
            height: particle.size,
            background: `radial-gradient(circle, rgba(255,255,255,0.9) 0%, rgba(255,200,200,${particle.opacity}) 50%, transparent 70%)`,
            borderRadius: '50%',
          }}
          initial={{ y: particle.y, opacity: 0 }}
          animate={{
            y: ['0vh', '110vh'],
            x: [0, Math.sin(particle.id) * 50 - 25, Math.sin(particle.id * 2) * 80 - 40, 0],
            opacity: [0, particle.opacity, particle.opacity * 0.7, 0],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}

// 主演卡片组件 - 大卡片配4K人像图
function LeadActorCard({
  cast,
  index,
}: {
  cast: (typeof movieData.cast)[0];
  index: number;
}) {
  return (
    <motion.div
      variants={fadeInUp}
      className={`relative group ${index === 0 ? 'md:row-span-2' : ''}`}
    >
      <div className="relative overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 h-full">
        {/* 4K人像图片 */}
        <div className="aspect-[3/4] w-full overflow-hidden relative">
          <motion.div
            className="h-full w-full"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.5 }}
          >
            <img
              src={cast.image}
              alt={cast.name}
              className="h-full w-full object-cover"
            />
          </motion.div>
          {/* 渐变遮罩 */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        </div>

        {/* 角色信息 - 悬浮显示 */}
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 via-black/50 to-transparent pt-20">
          <motion.h3
            className="text-2xl font-medium text-white"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            {cast.name}
          </motion.h3>
          <motion.p
            className="text-sky-blue-light mt-1 font-medium"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            {cast.role}
          </motion.p>
          <motion.p
            className="mt-3 text-white/80 leading-relaxed text-sm"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {cast.description}
          </motion.p>
        </div>

        {/* 主演徽章 */}
        <div className="absolute top-4 left-4">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-white text-sm font-medium backdrop-blur-sm">
            <Star className="h-4 w-4" />
          </span>
        </div>

        {/* 装饰元素 */}
        <div className="absolute top-4 right-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <Sparkles className="h-5 w-5 text-sky-blue-light" />
        </div>
      </div>
    </motion.div>
  );
}

// 配角卡片组件 - 简洁文字风格
function SupportingActorCard({
  cast,
  index,
}: {
  cast: (typeof movieData.cast)[0];
  index: number;
}) {
  return (
    <motion.div
      variants={fadeInUp}
      className="group"
    >
      <div className="relative overflow-hidden rounded-xl bg-white/80 backdrop-blur-sm shadow-md transition-all duration-300 hover:shadow-lg hover:-translate-y-1 p-5 border border-sky-blue-light/20">
        {/* 角色信息 - 纯文字 */}
        <div className="flex flex-col">
          <motion.h3
            className="text-lg font-medium text-foreground"
            initial={{ y: 10, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            {cast.name}
          </motion.h3>
          <motion.p
            className="text-sky-blue-dark mt-0.5 font-medium text-sm"
            initial={{ y: 10, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {cast.role}
          </motion.p>
          <motion.p
            className="mt-2 text-text-light leading-relaxed text-xs line-clamp-2"
            initial={{ y: 10, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            {cast.description}
          </motion.p>
        </div>

        {/* 装饰线 */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-sky-blue/20 via-sky-blue-light/30 to-transparent" />

        {/* 序号标记 */}
        <div className="absolute top-4 right-4">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sky-blue-light/30 text-sky-blue-dark text-xs font-medium">
            {index + 1}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

// 评价卡片组件
function ReviewCard({ review }: { review: (typeof movieData.reviews)[0] }) {
  return (
    <motion.div
      variants={fadeInUp}
      className="relative overflow-hidden rounded-xl bg-white p-6 shadow-md transition-all duration-300 hover:shadow-lg"
    >
      <div className="mb-4 flex items-center justify-between">
        <span className="font-medium text-foreground">{review.source}</span>
        <div className="flex items-center gap-1">
          {Array.from({ length: Math.floor(review.rating) }).map((_, i) => (
            <Star
              key={i}
              className="h-4 w-4 fill-accent text-accent"
            />
          ))}
          <span className="ml-2 text-sm text-text-light">
            {review.rating}/{review.maxRating}
          </span>
        </div>
      </div>
      <div className="relative">
        <Quote className="absolute -left-1 -top-1 h-5 w-5 text-sky-blue/30" />
        <p className="relative pl-4 text-foreground leading-relaxed">
          {review.comment}
        </p>
      </div>
      <div className="mt-4 flex items-center gap-2">
        <div className="h-px flex-1 bg-gradient-to-r from-sky-blue/30 to-transparent" />
        <Heart className="h-4 w-4 text-accent/50" />
      </div>
    </motion.div>
  );
}

// Hero 区域
function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* 滚动进度条 */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-sky-blue via-sky-blue-dark to-accent z-50 origin-left"
        style={{ scaleX: smoothProgress }}
      />

      {/* 背景图片 - 使用 img 标签实现更好的人物展示效果 */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/img/hero_clean.jpg)', y }}
        />
        {/* 渐变遮罩 - 顶部轻微压暗，中间透明，底部柔和过渡 */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/80"
          style={{ y }}
        />
      </div>

      {/* 顶部装饰性光晕 */}
      <motion.div
        className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-gradient-to-br from-white/10 to-transparent blur-[120px]"
        animate={{
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      {/* 内容 */}
      <motion.div
        className="relative z-10 text-center px-4"
        style={{ opacity }}
      >
        {/* 上映日期标签 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6"
        >
          <span className="inline-block rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-5 py-2 text-sm font-medium text-white tracking-widest">
            2026.02.06 — ON SCREEN
          </span>
        </motion.div>

        {/* 标题 - 主标题 */}
        <motion.h1
          className="font-serif text-4xl font-light leading-tight text-white md:text-6xl lg:text-7xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="block tracking-wide">{movieData.title}</span>
          <span className="block mt-2 text-white/90">{movieData.subtitle}</span>
        </motion.h1>

        {/* 英文标题 */}
        <motion.p
          className="mt-6 text-sm font-light tracking-[0.4em] text-white/70 md:text-base"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {movieData.titleEn}
        </motion.p>

        {/* 主演信息 - 更优雅的展示 */}
        <motion.div
          className="mt-12 flex flex-wrap items-center justify-center gap-6 md:gap-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {movieData.cast.slice(0, 3).map((cast, index) => (
            <div
              key={index}
              className="flex items-center gap-3"
            >
              <div className="h-px w-8 bg-white/30" />
              <div className="text-left">
                <p className="text-white font-medium text-sm">{cast.name}</p>
                <p className="text-white/50 text-xs">{cast.role.replace(' 役', '')}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* 统计数据 - 更简洁的设计 */}
        <motion.div
          className="mt-16 flex items-center justify-center gap-8 md:gap-12"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          transition={{ delayChildren: 0.8 }}
        >
          <motion.div
            variants={fadeInUp}
            className="text-center"
          >
            <p className="text-3xl font-light text-white">11.76<span className="text-lg">億</span></p>
            <p className="text-xs text-white/50 tracking-widest mt-1">BOX OFFICE</p>
          </motion.div>
          <div className="h-12 w-px bg-gradient-to-b from-transparent via-white/30 to-transparent" />
          <motion.div
            variants={fadeInUp}
            className="text-center"
          >
            <p className="text-3xl font-light text-white">4.5<span className="text-lg">/5</span></p>
            <p className="text-xs text-white/50 tracking-widest mt-1">Filmarks</p>
          </motion.div>
          <div className="h-12 w-px bg-gradient-to-b from-transparent via-white/30 to-transparent" />
          <motion.div
            variants={fadeInUp}
            className="text-center"
          >
            <p className="text-3xl font-light text-white">02.06</p>
            <p className="text-xs text-white/50 tracking-widest mt-1">RELEASE</p>
          </motion.div>
        </motion.div>

        {/* 滚动提示 */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="flex flex-col items-center gap-2 text-white/40">
            <span className="text-[10px] tracking-[0.3em]">SCROLL</span>
            <div className="h-10 w-px bg-gradient-to-b from-white/30 to-transparent" />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

// 简介区域
function StorySection() {
  return (
    <section className="relative py-24 px-4">
      <div className="mx-auto max-w-4xl">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-sm font-medium tracking-[0.3em] text-sky-blue-dark">
            STORY
          </span>
          <h2 className="mt-4 font-serif text-3xl font-light text-foreground md:text-4xl">
             Story
          </h2>
          <div className="mt-4 h-px w-24 mx-auto bg-gradient-to-r from-transparent via-sky-blue to-transparent" />
        </motion.div>

        <motion.div
          className="relative rounded-3xl bg-gradient-to-br from-white to-sky-blue-light/30 p-8 md:p-12 shadow-xl"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* 装饰 */}
          <div className="absolute -top-6 -left-6">
            <Quote className="h-12 w-12 text-sky-blue/20" />
          </div>

          <div className="relative z-10">
            <p className="text-lg leading-relaxed text-foreground md:text-xl">
              遺品整理士として働く<span className="font-semibold text-sky-blue-dark">清水美空（浜辺美波）</span>。
              彼女は逝去した人々の残した品を整理しながら、
              それぞれの人生に触れていく。
            </p>
            <p className="mt-6 text-lg leading-relaxed text-foreground md:text-xl">
              ある日、美空は<span className="font-semibold text-sky-blue-dark">漆原礼二（目黒蓮）</span>
              という青年に出会う。礼二は、美空と共に、
              遺された人々の想いに耳を傾けていく。
              二人の歩みは、静かに、しかし深く、
              人々の心に響いてゆく——
            </p>
            <p className="mt-8 text-center font-serif text-2xl text-sky-blue-dark italic">
              「大切な人との別れは—
              まだ終わらない物語の始まり。」
            </p>
          </div>

          {/* 装饰圆点 */}
          <div className="absolute bottom-4 right-4 flex gap-2">
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                className="h-2 w-2 rounded-full bg-sky-blue/30"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.3,
                }}
              />
            ))}
          </div>
        </motion.div>

        {/* 观影提示 */}
        <motion.div
          className="mt-12 flex items-center justify-center gap-3 rounded-xl bg-accent/5 px-6 py-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <Play className="h-5 w-5 text-accent" />
          <span className="text-sm text-text-light">
            劇場にて、ご上映前に是非お聴きください
          </span>
        </motion.div>
      </div>
    </section>
  );
}

// 官方预告片区域
function TrailerSection() {
  return (
    <section className="relative py-24 px-4 bg-gradient-to-b from-warm-white to-cream">
      <div className="mx-auto max-w-5xl">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-sm font-medium tracking-[0.3em] text-sky-blue-dark">
            TRAILER
          </span>
          <h2 className="mt-4 font-serif text-3xl font-light text-foreground md:text-4xl">
            Official Trailer
          </h2>
          <p className="mt-4 text-text-light max-w-2xl mx-auto">
            あなたの心に、静かに響く物語の幕開け。
            <br />
            浜辺美波 × 目黒蓮 — 忘れられない邂逅の瞬間を、お届けします。
          </p>
          <div className="mt-4 h-px w-24 mx-auto bg-gradient-to-r from-transparent via-sky-blue to-transparent" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative rounded-2xl overflow-hidden shadow-2xl"
        >
          {/* 视频容器 */}
          <div className="relative aspect-video bg-black">
            <iframe
              src="https://www.youtube.com/embed/N8WoJrqZfto?rel=0&showinfo=0&controls=1&modestbranding=1"
              title="Official Trailer - ほどなく、お別れです"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
            />
          </div>

          {/* 装饰边框 */}
          <div className="absolute inset-0 rounded-2xl ring-1 ring-sky-blue/20 pointer-events-none" />
        </motion.div>

        {/* 预告片信息 */}
        <motion.div
          className="mt-12 flex flex-wrap items-center justify-center gap-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center gap-2 text-text-light">
            <Film className="h-5 w-5 text-sky-blue" />
            <span className="text-sm">2分15秒</span>
          </div>
          <div className="h-4 w-px bg-sky-blue/30" />
          <div className="flex items-center gap-2 text-text-light">
            <Calendar className="h-5 w-5 text-sky-blue" />
            <span className="text-sm">特報映像 2025.12.1</span>
          </div>
          <div className="h-4 w-px bg-sky-blue/30" />
          <a
            href="https://www.youtube.com/@hodonaku"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-sky-blue-dark hover:text-sky-blue transition-colors"
          >
            <span>公式チャンネルを見る</span>
            <ExternalLink className="h-4 w-4" />
          </a>
        </motion.div>

        {/* 情感标语 */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="inline-flex flex-col items-center gap-4">
            <p className="font-serif text-2xl text-foreground italic">
              「出会えたことは—
              <br />
              決して偶然ではない。」
            </p>
            <div className="h-px w-32 bg-gradient-to-r from-transparent via-sky-blue to-transparent" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// 角色介绍区域
function CastSection() {
  const leads = movieData.cast.slice(0, 2);
  const supporting = movieData.cast.slice(2);

  return (
    <section className="relative py-24 px-4 bg-gradient-to-b from-cream to-sky-blue-light/10">
      <div className="mx-auto max-w-6xl">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-sm font-medium tracking-[0.3em] text-sky-blue-dark">
            CAST
          </span>
          <h2 className="mt-4 font-serif text-3xl font-light text-foreground md:text-4xl">
            Cast & Character
          </h2>
          <p className="mt-4 text-text-light max-w-2xl mx-auto">
            豪華俳優陣が彩る、忘れられない物語。
          </p>
          <div className="mt-4 h-px w-24 mx-auto bg-gradient-to-r from-transparent via-sky-blue to-transparent" />
        </motion.div>

        {/* 主演区域 - 大卡片网格 */}
        <div className="mb-12">
          <motion.h3
            className="text-center text-lg font-medium text-foreground mb-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <span className="bg-gradient-to-r from-accent to-sky-blue bg-clip-text text-transparent">
              Main Cast
            </span>
          </motion.h3>
          <motion.div
            className="grid gap-8 md:grid-cols-2"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {leads.map((cast, index) => (
              <LeadActorCard key={index} cast={cast} index={index} />
            ))}
          </motion.div>
        </div>

        {/* 配角区域 - 小卡片网格 */}
        <div>
          <motion.h3
            className="text-center text-sm font-medium text-text-muted mb-6 tracking-widest"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            SUPPORTING CAST
          </motion.h3>
          <motion.div
            className="grid gap-4 md:grid-cols-3 lg:grid-cols-5"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delayChildren: 0.3 }}
          >
            {supporting.map((cast, index) => (
              <SupportingActorCard key={index + 2} cast={cast} index={index + 2} />
            ))}
          </motion.div>
        </div>

        {/* 主演提示 */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <div className="inline-flex flex-wrap items-center justify-center gap-3 rounded-2xl bg-white/60 backdrop-blur-sm px-8 py-6 shadow-md">
            <p className="text-text-light">
              <span className="font-semibold text-foreground">浜辺美波</span>
              <span className="mx-3 text-accent">×</span>
              <span className="font-semibold text-foreground">目黒蓮</span>
              <span className="mx-2 text-text-muted">|</span>
              初主演作品
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Twitter/X 动态区域
function TwitterSection() {
  return (
    <section className="relative py-24 px-4 bg-gradient-to-b from-white to-sky-blue-light/10">
      <div className="mx-auto max-w-4xl">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-sm font-medium tracking-[0.3em] text-sky-blue-dark">
            SOCIAL
          </span>
          <h2 className="mt-4 font-serif text-3xl font-light text-foreground md:text-4xl">
            Latest Updates
          </h2>
          <p className="mt-4 text-text-light">
            公式アカウントからの最新情報
          </p>
          <div className="mt-4 h-px w-24 mx-auto bg-gradient-to-r from-transparent via-sky-blue to-transparent" />
        </motion.div>

        <motion.div
          className="grid gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {tweets.map((tweet) => (
            <motion.div
              key={tweet.id}
              variants={fadeInUp}
              className="relative rounded-xl bg-white p-4 shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              {/* X/Twitter 风格布局 */}
              <div className="flex gap-3">
                {/* 头像 */}
                <div className="flex-shrink-0">
                  <img
                    src={tweet.user.avatar}
                    alt={tweet.user.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                </div>

                {/* 内容 */}
                <div className="flex-1 min-w-0">
                  {/* 用户信息 */}
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-foreground">{tweet.user.name}</span>
                    <span className="text-text-muted">@{tweet.user.handle.replace('@', '')}</span>
                    <span className="text-text-muted">·</span>
                    <span className="text-text-muted">{tweet.time}</span>
                  </div>

                  {/* 推文内容 */}
                  <p className="mt-2 text-foreground whitespace-pre-line leading-relaxed">
                    {tweet.content}
                  </p>

                  {/* 互动按钮 */}
                  <div className="mt-4 flex items-center justify-between max-w-md">
                    <button className="flex items-center gap-2 text-text-muted hover:text-sky-blue transition-colors group">
                      <div className="p-2 rounded-full group-hover:bg-sky-blue-light/20 transition-colors">
                        <MessageCircle className="h-4 w-4" />
                      </div>
                      <span className="text-sm">{tweet.replies}</span>
                    </button>
                    <button className="flex items-center gap-2 text-text-muted hover:text-green-500 transition-colors group">
                      <div className="p-2 rounded-full group-hover:bg-green-100 transition-colors">
                        <Repeat className="h-4 w-4" />
                      </div>
                      <span className="text-sm">{tweet.retweets}</span>
                    </button>
                    <button className="flex items-center gap-2 text-text-muted hover:text-accent transition-colors group">
                      <div className="p-2 rounded-full group-hover:bg-accent/10 transition-colors">
                        <ThumbsUp className="h-4 w-4" />
                      </div>
                      <span className="text-sm">{tweet.likes.toLocaleString()}</span>
                    </button>
                    <button className="flex items-center gap-2 text-text-muted hover:text-sky-blue transition-colors group">
                      <div className="p-2 rounded-full group-hover:bg-sky-blue-light/20 transition-colors">
                        <Share2 className="h-4 w-4" />
                      </div>
                    </button>
                  </div>
                </div>
              </div>

              {/* 装饰线 */}
              <div className="absolute bottom-0 left-16 right-4 h-px bg-gradient-to-r from-sky-blue/20 to-transparent" />
            </motion.div>
          ))}
        </motion.div>

        {/* 关注按钮 */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <a
            href="https://twitter.com/hodonaku_movie"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-black px-6 py-3 text-white transition-all hover:bg-gray-800 hover:scale-105"
          >
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
            <span>@hodonaku_movie</span>
            <span className="text-white/60">をフォロー</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

// 口碑展示区域
function ReviewsSection() {
  return (
    <section className="relative py-24 px-4">
      <div className="mx-auto max-w-6xl">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-sm font-medium tracking-widest text-sky-blue-dark">
            REVIEWS
          </span>
          <h2 className="mt-4 font-serif text-3xl font-light text-foreground md:text-4xl">
            Reviews & Awards
          </h2>
          <div className="mt-4 h-px w-24 mx-auto bg-gradient-to-r from-transparent via-sky-blue to-transparent" />
        </motion.div>

        <motion.div
          className="grid gap-6 md:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {movieData.reviews.map((review, index) => (
            <ReviewCard key={index} review={review} />
          ))}
        </motion.div>

        {/* 票房亮点 */}
        <motion.div
          className="mt-16 rounded-2xl bg-gradient-to-r from-sky-blue-light/50 to-warm-white p-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <TrendingUp className="mx-auto mb-4 h-8 w-8 text-accent" />
          <h3 className="text-2xl font-semibold text-foreground">
            初週票房収入 11.76億円
          </h3>
          <p className="mt-2 text-text-light">2026年2月6日〜2月12日 (7日間)</p>
          <p className="mt-4 text-sm text-text-muted">
            ※興行通信社調べ
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// BTS 照片数据
const btsPhotos = [
  {
    src: "/img/bts1.jpg",
    alt: "浜辺美波と目黒蓮のショット",
    caption: "浜辺美波 × 目黒蓮 - Together on Set",
  },
  {
    src: "/img/bts2.jpg",
    alt: "目黒蓮の撮影風景",
    caption: "目黒蓮 - Working Hard on Set",
  },
  {
    src: "/img/bts3.jpg",
    alt: "浜辺美波の撮影風景",
    caption: "浜辺美波 - Behind the Scenes",
  },
];

// 片场花絮区域
function BTSSection() {
  return (
    <section className="relative py-24 px-4 bg-gradient-to-b from-sky-blue-light/20 to-cream">
      <div className="mx-auto max-w-6xl">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-sm font-medium tracking-widest text-sky-blue-dark">
            SPECIAL
          </span>
          <h2 className="mt-4 font-serif text-3xl font-light text-foreground md:text-4xl">
            Behind the Scenes
          </h2>
          <p className="mt-4 text-text-light">撮影現場の素顔</p>
          <div className="mt-4 h-px w-24 mx-auto bg-gradient-to-r from-transparent via-sky-blue to-transparent" />
        </motion.div>

        {/* 瀑布流网格 */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {btsPhotos.map((photo, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className={`relative group overflow-hidden rounded-xl shadow-lg ${
                index === 0 ? "md:col-span-2 md:row-span-2" : ""
              }`}
            >
              <motion.div
                className="relative"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.5 }}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover aspect-[4/3]"
                />
                {/* 悬浮遮罩 */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                {/* 相机图标装饰 */}
                <div className="absolute top-4 left-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="flex items-center gap-2 rounded-full bg-black/30 px-3 py-1.5 backdrop-blur-sm">
                    <Camera className="h-4 w-4 text-white" />
                    <span className="text-xs text-white">BTS</span>
                  </div>
                </div>

                {/* 文字说明 */}
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full transition-transform duration-300 group-hover:translate-y-0">
                  <p className="text-white font-medium text-sm">
                    {photo.caption}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* 装饰性引用 */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <div className="inline-flex items-center gap-3 rounded-2xl bg-white/60 backdrop-blur-sm px-8 py-6 shadow-md">
            <Quote className="h-6 w-6 text-sky-blue/40 flex-shrink-0" />
            <p className="font-serif text-lg text-foreground italic">
              二人の化学反応が、
              <br className="md:hidden" />
              さらなる物語を紡ぎます
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// 结尾区域
function FooterSection() {
  return (
    <section className="relative py-24 px-4 text-center">
      <div className="mx-auto max-w-2xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-serif text-4xl font-light text-foreground md:text-5xl">
            ほどなく、<br />
            <span className="bg-gradient-to-r from-sky-blue-dark to-sky-blue bg-clip-text text-transparent">
              お別れです
            </span>
          </h2>
          <p className="mt-6 text-lg text-text-light">
            2026年2月6日(金) <span className="mx-2">•</span>{" "}
            全国公開
          </p>

          <motion.div
            className="mt-12 flex flex-col items-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <a
              href="#"
              className="group relative overflow-hidden rounded-full bg-sky-blue px-8 py-3 text-white transition-all hover:bg-sky-blue-dark"
            >
              <span className="relative z-10 flex items-center gap-2">
                公式アカウントをフォロー
                <Heart className="h-4 w-4 transition-transform group-hover:scale-110" />
              </span>
            </a>
          </motion.div>

          <div className="mt-16 flex justify-center gap-8 text-sm text-text-muted">
            <a href="#" className="transition-colors hover:text-foreground">
              公式サイト
            </a>
            <a href="#" className="transition-colors hover:text-foreground">
              映画情報
            </a>
            <a href="#" className="transition-colors hover:text-foreground">
              © 2026
            </a>
          </div>
        </motion.div>
      </div>

      {/* 背景装饰 */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-96 w-96 rounded-full bg-sky-blue/10 blur-3xl" />
      </div>
    </section>
  );
}

// 主页面组件
export default function Home() {
  return (
    <div className="min-h-screen bg-warm-white">
      <FloatingParticles />
      <HeroSection />
      <StorySection />
      <TrailerSection />
      <CastSection />
      <TwitterSection />
      <ReviewsSection />
      <BTSSection />
      <FooterSection />
    </div>
  );
}
