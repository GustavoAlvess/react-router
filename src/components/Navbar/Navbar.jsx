import { Link  } from "react-router-dom";
import styles from './Navbar.module.css';


function Navbar() {
    return (
        <nav className={styles.navbar}>
            <div className={styles.logo}>LOGO</div>
            <ul className={styles.links}>
                <Link to="/">Home</Link>
                <Link to="/sobre">Sobre</Link>
                <Link to="/contato">Contato</Link>
            </ul>
        </nav>
    );
}
export default Navbar;
