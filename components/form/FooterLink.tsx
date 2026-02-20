import Link from "next/link";

function FooterLink({ text, linkText, href }: FooterLinkProps) {
  return (
    <div className="text-center pt-4 text-sm text-gray-500">
      <span>{text}</span>
      <Link href={href} className="footer-link">
        {linkText}
      </Link>
    </div>
  );
}

export default FooterLink;
