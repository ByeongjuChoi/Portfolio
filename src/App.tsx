import Layout from './components/Layout';

function App() {
  return (
    <Layout>
        <section id="about" className="mb-16">
            <h2 className="text-3xl font-bold text-accent mb-4">소개</h2>
            <p className="text-gray-400 leading-relaxed">
                저는 ooo입니다. React, TypeScript, Java, SpringBoot, C# 을 주로 사용하며, 협업과 성장을 중요하게 생각합니다.
            </p>
        </section>

        <section id="projects" className="mb-16">
            <h2 className="text-3xl font-bold text-indigo-700 mb-4">프로젝트</h2>
            <p className="text-gray-700 leading-relaxed">
                프로젝트 목록 
                GitHub 링크
            </p>
        </section>

        <section id="contact">
            <h2 className="text-3xl font-bold text-indigo-700 mb-4">연락처</h2>
            <p className="text-gray-700 leading-relaxed">이메일: bisu3204@naver.com</p>
        </section>

    </Layout>
  );
}

export default App;
