import React from 'react';
import './Profile.css';

function Profile() {
    return (
        <section className="profile-section">
            <h2 className="section-title">Profile : Title</h2>
            <div className="profile-main">
                <div className="profile-photo">
                    <img src={process.env.PUBLIC_URL + '/bb.png'} alt="프로필 사진" className="profile-img" />
                </div>
                <div className="profile-info">
                    <div className="iam">
                        <strong>_I AM</strong><br />
                        이름: 이프로<br />
                        포지션: PM 서비스 기획 / FE Developer(jr)
                    </div>
                    <div className="contact">
                        <strong>_Contact</strong><br />
                        Email: leepro@naver.com<br />
                        Phone: +082 - 1234-5678
                    </div>
                    <div className="channel">
                        <strong>_Channel</strong><br />
                        SNS : <input type="text" placeholder="SNS 주소" className="input-box" /><br />
                        GitHub : <input type="text" placeholder="GitHub 주소" className="input-box" />
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Profile;
