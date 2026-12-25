import { COMPANY_NAME } from '@/constants/company';
import './Footer.scss';


const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__inner">
          &copy; {COMPANY_NAME} {new Date().getFullYear()}
        <p className="footer__text">
        </p>
      </div>
    </footer>
  );
};

export default Footer;