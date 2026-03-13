import { Target, Users, Award, Heart, Calendar, Globe, TrendingUp, Shield } from 'lucide-react'

const AboutPage = () => {
  const milestones = [
    { year: '2016', title: '公司成立', description: '在天津成立诺比创意设计有限公司' },
    { year: '2018', title: '业务拓展', description: '新增室内装饰装修和工程设计业务' },
    { year: '2020', title: '团队壮大', description: '设计团队扩充至30人以上规模' },
    { year: '2022', title: '数字化升级', description: '全面推行数字化设计流程' },
    { year: '2024', title: '品牌升级', description: '完成品牌形象全面升级' }
  ]

  const values = [
    {
      icon: <Target className="h-8 w-8 text-primary-600" />,
      title: '追求卓越',
      description: '对每一个设计项目都追求最高标准，确保交付质量'
    },
    {
      icon: <Heart className="h-8 w-8 text-primary-600" />,
      title: '客户至上',
      description: '以客户需求为中心，提供个性化设计解决方案'
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-primary-600" />,
      title: '持续创新',
      description: '不断探索新设计理念和技术，保持行业领先'
    },
    {
      icon: <Shield className="h-8 w-8 text-primary-600" />,
      title: '诚信务实',
      description: '以诚信为本，踏实做事，真诚待人'
    }
  ]

  const teamMembers = [
    {
      name: '张明',
      position: '设计总监',
      description: '15年设计经验，擅长品牌视觉和空间设计',
      avatarColor: 'bg-blue-100 text-blue-600'
    },
    {
      name: '李思',
      position: '创意总监',
      description: '专注于数字广告和多媒体设计',
      avatarColor: 'bg-purple-100 text-purple-600'
    },
    {
      name: '王强',
      position: '工程总监',
      description: '资深建筑设计师，主持多项大型项目',
      avatarColor: 'bg-green-100 text-green-600'
    },
    {
      name: '赵琳',
      position: '客户总监',
      description: '10年客户服务经验，确保项目顺利推进',
      avatarColor: 'bg-orange-100 text-orange-600'
    }
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="gradient-bg section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              关于诺比创意
            </h1>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
              诺比创意(天津)设计有限公司成立于2016年，专注于为企业和个人提供专业的
              设计服务。我们致力于通过创新的设计思维和专业的技术能力，
              为客户创造卓越的品牌价值和空间体验。
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">我们的使命</h2>
              <p className="text-gray-600 mb-6">
                通过专业的设计服务，帮助客户在激烈的市场竞争中建立独特的品牌形象，
                提升品牌价值和市场影响力。
              </p>
              <p className="text-gray-600 mb-6">
                我们相信好的设计不仅能够吸引眼球，更能传递品牌价值，
                连接产品与用户，创造持久的商业价值。
              </p>
              <div className="flex items-center space-x-4">
                <div className="bg-primary-100 p-4 rounded-lg">
                  <Globe className="h-8 w-8 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">愿景目标</h3>
                  <p className="text-gray-600">成为中国设计行业的领先品牌</p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-primary-50 p-6 rounded-xl">
                <Award className="h-10 w-10 text-primary-600 mb-4" />
                <h3 className="font-bold text-gray-900 mb-2">专业团队</h3>
                <p className="text-gray-600">30+专业设计师</p>
              </div>
              <div className="bg-secondary-50 p-6 rounded-xl">
                <Calendar className="h-10 w-10 text-secondary-600 mb-4" />
                <h3 className="font-bold text-gray-900 mb-2">丰富经验</h3>
                <p className="text-gray-600">8年行业经验</p>
              </div>
              <div className="bg-green-50 p-6 rounded-xl">
                <Users className="h-10 w-10 text-green-600 mb-4" />
                <h3 className="font-bold text-gray-900 mb-2">服务客户</h3>
                <p className="text-gray-600">500+项目经验</p>
              </div>
              <div className="bg-purple-50 p-6 rounded-xl">
                <Target className="h-10 w-10 text-purple-600 mb-4" />
                <h3 className="font-bold text-gray-900 mb-2">专业领域</h3>
                <p className="text-gray-600">6大核心业务</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">核心价值</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              我们坚持的设计理念和服务准则，确保为客户提供最优质的设计体验
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center card-hover"
              >
                <div className="mb-4 flex justify-center">{value.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">发展历程</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              自2016年成立以来，我们不断成长和进步，为客户提供更优质的设计服务
            </p>
          </div>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-gray-200 transform -translate-y-1/2 hidden md:block"></div>
            
            <div className="grid md:grid-cols-5 gap-8">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className="relative text-center md:text-left"
                >
                  <div className="flex flex-col items-center">
                    {/* Year circle */}
                    <div className="bg-primary-600 text-white w-16 h-16 rounded-full flex items-center justify-center font-bold text-lg mb-4 relative z-10">
                      {milestone.year}
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow-sm">
                      <h3 className="font-bold text-gray-900 mb-2">{milestone.title}</h3>
                      <p className="text-gray-600 text-sm">{milestone.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">核心团队</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              我们的团队由经验丰富的设计师、工程师和项目经理组成，
              为客户提供专业、高效的设计服务
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="bg-white rounded-xl overflow-hidden shadow-sm card-hover"
              >
                <div className="p-6">
                  <div className="flex flex-col items-center text-center">
                    <div className={`h-20 w-20 rounded-full flex items-center justify-center text-2xl font-bold mb-4 ${member.avatarColor}`}>
                      {member.name.charAt(0)}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
                    <div className="text-primary-600 font-medium mb-3">{member.position}</div>
                    <p className="text-gray-600 text-sm">{member.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <p className="text-gray-600">
              除了核心团队外，我们还有30多名专业设计师和技术人员，
              共同为客户提供全方位的设计支持和服务。
            </p>
          </div>
        </div>
      </section>

      {/* Culture Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">企业文化</h2>
            <div className="bg-gradient-to-r from-primary-50 to-secondary-50 p-8 rounded-2xl">
              <p className="text-lg text-gray-700 italic mb-6">
                "设计不仅是形式的美，更是功能的优化和体验的提升。
                我们相信，好的设计能够改变人们的生活和工作方式。"
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <div className="bg-white p-4 rounded-lg">
                  <div className="font-bold text-gray-900">创新</div>
                  <div className="text-gray-600 text-sm">持续探索新的可能性</div>
                </div>
                <div className="bg-white p-4 rounded-lg">
                  <div className="font-bold text-gray-900">协作</div>
                  <div className="text-gray-600 text-sm">团队合作创造更大价值</div>
                </div>
                <div className="bg-white p-4 rounded-lg">
                  <div className="font-bold text-gray-900">责任</div>
                  <div className="text-gray-600 text-sm">对每一个项目负责到底</div>
                </div>
                <div className="bg-white p-4 rounded-lg">
                  <div className="font-bold text-gray-900">成长</div>
                  <div className="text-gray-600 text-sm">持续学习和自我提升</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutPage