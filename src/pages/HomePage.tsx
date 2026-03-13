import { ArrowRight, CheckCircle, Sparkles, Users, Award, Clock } from 'lucide-react'
import { Link } from 'react-router-dom'

const HomePage = () => {
  const services = [
    {
      title: '平面设计',
      description: '品牌视觉识别系统、画册设计、海报设计、包装设计等',
      icon: <Sparkles className="h-8 w-8 text-primary-600" />
    },
    {
      title: '广告设计',
      description: '数字广告、社交媒体广告、户外广告、视频广告创意',
      icon: <Award className="h-8 w-8 text-primary-600" />
    },
    {
      title: '室内设计',
      description: '住宅室内装饰装修、商业空间设计、办公环境设计',
      icon: <Users className="h-8 w-8 text-primary-600" />
    },
    {
      title: '工程设计',
      description: '建设工程设计、结构设计、施工图设计、技术咨询',
      icon: <Clock className="h-8 w-8 text-primary-600" />
    }
  ]

  const stats = [
    { value: '500+', label: '成功项目' },
    { value: '50+', label: '合作客户' },
    { value: '8年', label: '行业经验' },
    { value: '98%', label: '客户满意度' }
  ]

  const features = [
    '专业的设计团队，多年行业经验',
    '创新的设计理念，注重细节',
    '严格的质量控制，确保交付标准',
    '高效的沟通机制，快速响应',
    '合理的价格体系，性价比高',
    '完善的售后服务，持续支持'
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="gradient-bg section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-in">
              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  创意设计
                  <span className="block text-primary-700">塑造品牌价值</span>
                </h1>
                <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                  诺比创意设计有限公司，专注于提供专业的平面设计、广告设计、
                  室内装饰装修及建设工程设计服务，为您的品牌创造独特价值。
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact" className="btn-primary inline-flex items-center justify-center group">
                  立即咨询
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link to="/services" className="btn-secondary inline-flex items-center justify-center">
                  了解服务
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="relative h-64 md:h-80 lg:h-96 rounded-2xl overflow-hidden shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500 to-primary-700 opacity-90"></div>
                <div className="absolute inset-0 flex items-center justify-center p-8">
                  <div className="text-white text-center space-y-4">
                    <Sparkles className="h-12 w-12 mx-auto" />
                    <h3 className="text-2xl font-serif font-bold">设计让世界更美好</h3>
                    <p className="opacity-90">专业的创意，完美的执行</p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-lg hidden lg:block">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-700">8年</div>
                  <div className="text-gray-600">设计经验</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center card-hover"
              >
                <div className="text-3xl md:text-4xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-gray-600 mt-2">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">核心服务</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              我们提供全方位设计解决方案，从品牌视觉到空间设计，满足您的多样化需求
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 card-hover"
              >
                <div className="mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/services" className="btn-secondary inline-flex items-center group">
              查看全部服务
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                为什么选择诺比创意
              </h2>
              <p className="text-gray-600 mb-8">
                我们以专业的团队、创新的理念和严谨的态度，为客户提供优质的设计服务，
                助力客户在市场竞争中脱颖而出。
              </p>
              <ul className="space-y-4">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-gradient-to-br from-primary-50 to-primary-100 p-8 rounded-2xl">
              <div className="bg-white p-8 rounded-xl shadow-lg">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">设计流程</h3>
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="bg-primary-100 text-primary-700 h-10 w-10 rounded-full flex items-center justify-center font-bold">
                      1
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">需求沟通</h4>
                      <p className="text-gray-600 text-sm">深入了解客户需求</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="bg-primary-100 text-primary-700 h-10 w-10 rounded-full flex items-center justify-center font-bold">
                      2
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">方案设计</h4>
                      <p className="text-gray-600 text-sm">创意构思与方案制定</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="bg-primary-100 text-primary-700 h-10 w-10 rounded-full flex items-center justify-center font-bold">
                      3
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">设计执行</h4>
                      <p className="text-gray-600 text-sm">精细化的设计制作</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="bg-primary-100 text-primary-700 h-10 w-10 rounded-full flex items-center justify-center font-bold">
                      4
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">交付验收</h4>
                      <p className="text-gray-600 text-sm">质量检验与最终交付</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-700">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">开启您的创意之旅</h2>
            <p className="text-lg mb-8 text-primary-100">
              准备好与我们一起创造卓越的设计了吗？立即联系我们，获取专业的设计解决方案。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="bg-white text-primary-700 hover:bg-gray-100 font-bold px-8 py-4 rounded-lg text-lg transition-colors">
                立即联系
              </Link>
              <a href="tel:02212345678" className="bg-transparent border-2 border-white text-white hover:bg-white/10 font-bold px-8 py-4 rounded-lg text-lg transition-colors">
                022-1234-5678
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage