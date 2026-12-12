import { Link } from 'react-router-dom';

function ThankyouPage() {
    return (
        <div className='page page--thankyou'>
            <div className='thankyou-card'>
                <div className='thankyou-check' aria-hidden='true'>
                    <svg viewBox='0 0 52 52'>
                        <circle cx='26' cy='26' r='24' />
                        <path d='M14 27 l8 8 l16 -17' />
                    </svg>
                </div>
                <h1>Ви благодариме!</h1>
                <p>Вашата нарачка е успешно испратена</p>

                <div className='thankyou-actions'>
                    <Link to='/api/products' className='button'>
                        Продолжи со купување
                    </Link>
                    <Link to='/api' className='button'>
                        Назад на почетна
                    </Link>
                </div>

                <p className='thankyou-note'>
                📦 Достава: 1-3 работни дена <br />
                📞 За прашања: 07X XXX XXX
                </p>
            </div>
        </div>
    );
}

export default ThankyouPage;