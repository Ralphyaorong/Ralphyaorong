import { SubpageHero } from "@/components/SubpageHero";
import { hasLocalAsset } from "@/lib/local-media";
import { site } from "@/config/site";
import { assetUrl } from "@/lib/assets";

export const metadata = { title: "联系" };

export default function ContactPage() {
  const hasQr = hasLocalAsset(site.wechatQrPath);
  const complete = Boolean(site.email || hasQr);

  return (
    <>
      <SubpageHero
        eyebrow="CONTACT"
        title="联系我"
        description="如需沟通 AI 视觉内容岗位、企业新媒体 AI 工作流搭建与培训，或商业影像项目合作，欢迎通过下方方式联系。"
        image="/assets/generated/page-hero-contact.webp"
        alt="雨夜窗边的工作台与联系准备物品"
      />
      <section className="contact-page page--after-hero">
        {complete ? (
          <div className="contact-details">
            <div className="contact-meta">
              <p className="eyebrow">DIRECT CONTACT</p>
              {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
              <span className="contact-location">{site.location}</span>
              <p className="contact-note">
                欢迎邮件或微信联系；如需查看完整个人履历与 A4 简历 PDF，可联系我获取「简历档案」页面的访问密码。
              </p>
            </div>
            {hasQr && <img src={assetUrl(site.wechatQrPath)} alt="微信二维码" />}
          </div>
        ) : (
          <div className="contact-pending">
            <span>CONTACT STATUS</span>
            <h2>联系方式待补充</h2>
            <p>真实邮箱和微信二维码将在确认后展示。</p>
          </div>
        )}
      </section>
    </>
  );
}
