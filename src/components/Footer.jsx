export default function Footer() {
  return (
    <footer className="footer footer-center p-6 bg-base-300 text-base-content">
      <aside>
        <p>© {new Date().getFullYear()} Md Saifur Rahman. All Rights Reserved.</p>
        <p className="text-sm">
          Built with React, Tailwind CSS, DaisyUI & 💙
        </p>
      </aside>
    </footer>
  );
}
