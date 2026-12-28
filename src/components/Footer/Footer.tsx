import { COMPANY_NAME, COPYRIGHT } from '@/constants/company';
import './Footer.scss';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <p className="footer__text">
          {COPYRIGHT} {COMPANY_NAME} 
        </p>
      </div>
    </footer>
  );
};

export default Footer;