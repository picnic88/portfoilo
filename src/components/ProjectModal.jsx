import { useEffect } from 'react';
import award from "../assets/award.png"
import pddicle1 from "../assets/pddicle.png"
import pddicle2 from "../assets/pddicle2.png"
import mongle1 from "../assets/mongle1.png"
import mongle2 from "../assets/mongle3.png"
import learninglm1 from "../assets/learninglm3.png"
import learninglm2 from "../assets/learninglm4.png"
import ainterview1 from "../assets/ainterview1.jpg"
import ainterview2 from "../assets/ainterview2.jpg"

const prjBanner = {
  pddicle: ['pddicle', pddicle1, pddicle2],
  mongle: ['mongle', mongle1, mongle2],
  learninglm: ['learninglm', learninglm1, learninglm2],
  ainterview: ['ainterview', ainterview1, ainterview2],
  saveanimal: ['x', '', '']
};

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const closeOnEscape = event => event.key === 'Escape' && onClose();
    document.addEventListener('keydown', closeOnEscape);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={event => event.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="닫기">×</button>
        <div className="modal-intro">
          <h2 id="modal-title">{project.name}</h2>
          <p className="modal-date">{project.date}</p>
          <div className="tech-icons">{project.tech.map(tech => <i key={tech}>{tech}</i>)}</div>
          <p className="modal-summary">{project.detail}</p>
          <div className="modal-links"><a href={project.src}>GitHub 바로가기 ↗</a></div>
        </div>
        <hr />
        <div className="modal-detail">
          {project.award ?
            <div className='modal-detail-award'><h3>{project.award} </h3>
              <img src={award} className='award' />
            </div> : <h3></h3>}
          <h4>✦ &nbsp; 담당 역할</h4>
          <ul>{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
          <h4>▧ &nbsp; 작업 화면</h4>
          {prjBanner[project.imgName][0] === project.imgName ?
            <>
              <p className='notFoundImg'>*화질이 깨진 사진은 서버가 꺼져있는 관계로 로그인 문제로 접속이 어려워 가지고 있던 이미지로 우선 대체하였습니다</p>
              <div className="modal-gallery modalImgAlign">

                <div className='modalImgAlign_detail'>
                  <p>ONE</p>
                  <img src={prjBanner[project.imgName][1]} className='modalImg' />
                </div>
                <div className='modalImgAlign_detail'>
                  <p>TWO</p>
                  <img src={prjBanner[project.imgName][2]} className='modalImg' />
                </div>
              </div></> : <><p className='notFoundImg'>이미지를 찾지 못하였습니다ㅠㅠ</p></>
          }
        </div>
      </section>
    </div>
  );
}
