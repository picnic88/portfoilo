import profileImage from '../assets/profileImg.jpg';

export default function AboutSection() {
  return (
    <section className="intro-layout" id="home">
      <div className="profile">
        <h1>Capturing happiness<br /> in everyday life.</h1>
        <img className="portrait" src={profileImage} alt="프로필 사진" />
        <div className="profile-links"><a href="#contact">Email</a><a href="#contact">Contact</a></div>
      </div>
      <div className="about" id="about">
        <h2>About Me</h2>
        <p className="statement">저는 &nbsp;함께 배우며 더 나은 가치를 만드는 개발자 <span>✳</span> 입니다.</p>
        <div className="about-copy">
          <p>안녕하세요! UMC에서 프론트엔드와 백엔드 개발을 배우고 있는 <b>임세미</b> 입니다.</p>
          <p>새로운 것을 만들고, 그 과정에서 작은 불편을 해결하는 일을 좋아합니다.</p>
          <p>함께하는 동료들과 즐겁게 고민하고 협력하며, 더 나은 서비스를 만들어가는 과정을 중요하게 생각합니다.</p>
          <p>서비스 기획부터 디자인, 개발까지 다양한 경험을 바탕으로 </p>
          <p>다양한 직군의 팀원들을 이해하고 적극적으로 소통하며, 아이디어를 실제 서비스로 연결하고 싶습니다.</p>
        </div>
        <small className="updated">UPDATE · 2026.12.14</small>
        <a className="down" href="#skills">⌄</a>
      </div>
    </section>
  );
}
