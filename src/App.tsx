import Layout from './components/Layout';

function App() {
  return (
    <Layout>
        <section id="about" className="bg-emerald-900/30 backdrop-blur-md p-6 rounded-xl border border-emerald-700 shadow-[0_4px_30px_rgba(0,255,200,0.2)]">
            <h2 className="text-3xl font-bold text-emerald-300 mb-4">自己紹介</h2>
            <p className="text-emerald-100 leading-relaxed">
                フルスタックエンジニアとして、バックエンドからフロントエンドまで幅広い技術を活用し、ユーザー視点に立った開発を心がけています。  
                Java（Spring Boot）、C# (ASP.Net)、JavaScript、Oracle、PostgreSQLなどを用いた実務経験があり、現在はPerlとMojoliciousを用いたシステム保守・機能改善を担当しています。  
                ReactやMySQLなどの技術にも対応可能で、新しい技術への探究心と、チームでの円滑なコミュニケーションを大切にしています。
            </p>
        </section>

        <section id="experience" className="bg-emerald-900/30 backdrop-blur-md p-6 rounded-xl border border-emerald-700 shadow-[0_4px_30px_rgba(0,255,200,0.2)]">
            <h2 className="text-3xl font-bold text-emerald-300 mb-4">職務経歴</h2>
            <ul className="space-y-4 text-emerald-100">
                <li>
                <strong>ABCソリューション（2020年3月〜2023年6月）</strong><br />
                Java（Spring Boot）とOracleを用いた業務システムの開発・保守
                </li>
                <li>
                <strong>XYZテック（2018年1月〜2020年2月）</strong><br />
                C#とPostgreSQLを用いた社内業務システムの構築
                </li>
                <li>
                <strong>現在</strong><br />
                Perl（Mojolicious）を用いた既存システムの保守・改善
                </li>
            </ul>
        </section>

        <section id="skills" className="bg-emerald-900/30 backdrop-blur-md p-6 rounded-xl border border-emerald-700 shadow-[0_4px_30px_rgba(0,255,200,0.2)]">
            <h2 className="text-3xl font-bold text-emerald-300 mb-4">スキル</h2>
            <div className="grid grid-cols-2 gap-4 text-emerald-100">
                <div>
                <h3 className="font-semibold text-emerald-400">言語</h3>
                <p>Java, C#, JavaScript, Perl</p>
                </div>
                <div>
                <h3 className="font-semibold text-emerald-400">フレームワーク</h3>
                <p>Spring Boot, React, Mojolicious, ASP.Net</p>
                </div>
                <div>
                <h3 className="font-semibold text-emerald-400">データベース</h3>
                <p>Oracle, PostgreSQL, MySQL</p>
                </div>
                <div>
                <h3 className="font-semibold text-emerald-400">その他</h3>
                <p>Git, REST API, Linux</p>
                </div>
            </div>
            <p className="mt-4 text-sm text-emerald-300">
                ※ 実務経験あり：Java（Spring Boot）、C# (ASP.Net)、JavaScript、Oracle、PostgreSQL、Perl（Mojolicious）
            </p>
        </section>

        <section id="certifications" className="bg-emerald-900/30 backdrop-blur-md p-6 rounded-xl border border-emerald-700 shadow-[0_4px_30px_rgba(0,255,200,0.2)]">
            <h2 className="text-3xl font-bold text-emerald-300 mb-4">資格</h2>
            <ul className="list-disc list-inside text-emerald-100">
                <li>情報処理技術者試験（基本情報技術者）</li>
                <li>SQL開発者認定資格</li>
            </ul>
        </section>

        <section id="projects" className="bg-emerald-900/30 backdrop-blur-md p-6 rounded-xl border border-emerald-700 shadow-[0_4px_30px_rgba(0,255,200,0.2)]">
            <h2 className="text-3xl font-bold text-emerald-300 mb-4">作成したアプリ・サイト</h2>
            <div className="space-y-6 text-emerald-100">
                <div>
                <h3 className="text-xl font-semibold text-emerald-200">Todo管理アプリ</h3>
                <p>ReactとZustandを用いたタスク管理アプリ。ローカルストレージ対応、UI/UX重視。</p>
                <a href="https://github.com/yourusername/todo-app" className="text-emerald-400 hover:underline">GitHubを見る</a>
                </div>
                <div>
                <h3 className="text-xl font-semibold text-emerald-200">社内業務自動化システム</h3>
                <p>Spring BootとOracleを用いた業務効率化ツール。リアルタイムレポート機能を搭載。</p>
                </div>
            </div>
        </section>

        <section id="contact" className="bg-emerald-900/30 backdrop-blur-md p-6 rounded-xl border border-emerald-700 shadow-[0_4px_30px_rgba(0,255,200,0.2)]">
            <h2 className="text-3xl font-bold text-emerald-300 mb-4">連絡先</h2>
            <p className="text-emerald-100">📧 メール：bisu3204@naver.com</p>
            <p className="text-emerald-100">💼 GitHub：<a href="https://github.com/ByeongjuChoi" className="text-emerald-400 hover:underline">github.com/ByeongjuChoi</a></p>
        </section>

    </Layout>
  );
}

export default App;
