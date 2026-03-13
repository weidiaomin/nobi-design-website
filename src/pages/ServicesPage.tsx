import { Check, ArrowRight, Palette, Building, PaintBucket, Monitor, Home, FileText, Zap, Target, Users, Clock } from 'lucide-react'

const ServicesPage = () => {
  const mainServices = [
    {
      title: '平面设计',
      icon: <Palette className="h-10 w-10 text-primary-600" />,
      description: '专业的品牌视觉设计和印刷品设计服务',
      features: [
        '品牌视觉识别系统设计',
        '画册、手册、宣传册设计',
        '海报、展板、展览设计',
        '包装设计与结构优化',
        '企业画册与年度报告',
        '名片与商务用品设计'
      ],
      priceRange: '¥5,000 - ¥50,000'
    },
    {
      title: '广告设计',
      icon: <Monitor className="h-10 w-10 text-blue-600" />,
      description: '全方位的广告创意设计和媒体投放服务',
      features: [
        '数字广告创意设计',
        '社交媒体广告制作',
        '户外广告与灯箱设计',
        '电视与视频广告创意',
        '活动推广物料设计',
        '广告媒体策略咨询'
      ],
      priceRange: '¥8,000 - ¥100,000'
    },
    {
      title: '室内设计',
      icon: <Home className="h-10 w-10 text-green-600" />,
      description: '专业住宅和商业空间室内设计装修服务',
      features: [
        '住宅室内装饰装修',
        '商业空间设计规划',
        '办公环境优化设计',
        '展示空间与店铺设计',
        '软装搭配与家具选配',
        '照明设计与智能家居'
      ],
      priceRange: '¥20,000 - ¥500,000'
    },
    {
      title: '工程设计',
      icon: <Building className="h-10 w-10 text-orange-600" />,
      description: '专业的建筑工程设计和施工图绘制服务',
      features: [
        '建设工程设计咨询',
        '建筑结构设计与优化',
        '施工图设计与绘制',
        '装修工程图纸设计',
        '技术方案制定与评估',
        '工程监理与验收服务'
      ],
      priceRange: '¥50,000 - ¥2,000,000'
    }
  ]

  const additionalServices = [
    {
      title: '专业设计服务',
      icon: <Target className="h-6 w-6 text-primary-600" />,
      description: '定制化的专业设计解决方案'
    },
    {
      title: '数字广告设计',
      icon: <Zap className="h-6 w-6 text-blue-600" />,
      description: '互动式数字广告和多媒体设计'
    },
    {
      title: '设计咨询服务',
      icon: <Users className="h-6 w-6 text-green-600" />,
      description: '专业的设计策略和品牌咨询'
    },
    {
      title: '项目管理服务',
      icon: <Clock className="h-6 w-6 text-orange-600" />,
      description: '全程设计项目管理和进度控制'
    }
  ]

  const processSteps = [
    {
      step: '01',
      title: '需求沟通',
      description: '深入了解客户需求，明确项目目标和预算'
    },
    {
      step: '02',
      title: '方案策划',
      description: '制定详细的设计方案，包括时间表和资源分配'
    },
    {
      step: '03',
      title: '创意设计',
      description: '进行创意构思和设计执行，提供多种方案选择'
    },
    {
      step: '04',
      title: '修改完善',
      description: '根据客户反馈进行调整和优化，确保满意度'
    },
    {
      step: '05',
      title: '交付验收',
      description: '最终设计成果交付，提供完整的设计文件'
    },
    {
      step: '06',
      title: '后续支持',
      description: '提供设计成果的使用指导和后续服务支持'
    }
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="gradient-bg section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              产品与服务
            </h1>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
              诺比创意提供全方位的设计服务，从品牌视觉到空间设计，
              从传统媒体到数字平台，满足您在不同领域的创意需求。
            </p>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">核心服务项目</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              我们的核心服务覆盖设计领域的各个方面，为客户提供专业、高效的设计解决方案
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-8">
            {mainServices.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-xl overflow-hidden shadow-lg card-hover border border-gray-100"
              >
                <div className="p-8">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <div className="mb-4">{service.icon}</div>
                      <h3 className="text-2xl font-bold text-gray-900">{service.title}</h3>
                      <p className="text-gray-600 mt-2">{service.description}</p>
                    </div>
                    <div className="bg-primary-50 text-primary-700 font-bold px-4 py-2 rounded-lg">
                      {service.priceRange}
                    </div>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center">
                        <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <button className="btn-primary w-full justify-center">
                    咨询此服务
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">增值服务</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              除了核心设计服务外，我们还提供一系列增值服务，帮助客户更好地实现设计目标
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalServices.map((service, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 card-hover"
              >
                <div className="mb-4">{service.icon}</div>
                <h3 className="font-bold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600 text-sm">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Process */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">服务流程</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              我们拥有标准化的服务流程，确保每一个项目都能高效、高质量地完成
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {processSteps.map((step, index) => (
              <div
                key={index}
                className="relative"
              >
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 card-hover">
                  <div className="text-primary-600 font-bold text-2xl mb-4">{step.step}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gray-200"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="section-padding bg-primary-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">成功案例</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              我们为各行各业的客户提供了专业的设计服务，以下是部分成功案例
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl overflow-hidden shadow-lg">
              <div className="h-48 bg-gradient-to-br from-blue-400 to-blue-600"></div>
              <div className="p-6">
                <div className="text-sm text-blue-600 font-medium mb-2">品牌设计案例</div>
                <h3 className="font-bold text-gray-900 mb-3">XX科技公司品牌升级</h3>
                <p className="text-gray-600 text-sm mb-4">
                  为客户提供完整的品牌视觉识别系统设计，包括Logo、VI系统、应用物料等
                </p>
                <div className="text-sm text-gray-500">服务内容：品牌VI设计、画册设计、网站设计</div>
              </div>
            </div>
            <div className="bg-white rounded-xl overflow-hidden shadow-lg">
              <div className="h-48 bg-gradient-to-br from-green-400 to-green-600"></div>
              <div className="p-6">
                <div className="text-sm text-green-600 font-medium mb-2">室内设计案例</div>
                <h3 className="font-bold text-gray-900 mb-3">高端住宅室内设计</h3>
                <p className="text-gray-600 text-sm mb-4">
                  为高端住宅项目提供整体室内设计解决方案，包括空间规划、材质选择、软装搭配等
                </p>
                <div className="text-sm text-gray-500">服务内容：室内设计、装修指导、家具选配</div>
              </div>
            </div>
            <div className="bg-white rounded-xl overflow-hidden shadow-lg">
              <div className="h-48 bg-gradient-to-br from-purple-400 to-purple-600"></div>
              <div className="p-6">
                <div className="text-sm text-purple-600 font-medium mb-2">广告设计案例</div>
                <h3 className="font-bold text-gray-900 mb-3">电商平台广告推广</h3>
                <p className="text-gray-600 text-sm mb-4">
                  为电商平台提供全方位的数字广告创意设计，提升品牌曝光和用户转化
                </p>
                <div className="text-sm text-gray-500">服务内容：广告创意、素材设计、投放策略</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl p-8 md:p-12 text-center text-white">
            <h2 className="text-3xl font-bold mb-6">需要定制化设计服务？</h2>
            <p className="text-lg mb-8 text-primary-100">
              如果您有特殊的设计需求或想了解更多服务细节，我们的专业团队将为您提供个性化的解决方案。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-primary-700 hover:bg-gray-100 font-bold px-8 py-4 rounded-lg text-lg transition-colors">
                获取定制方案
              </button>
              <button className="bg-transparent border-2 border-white text-white hover:bg-white/10 font-bold px-8 py-4 rounded-lg text-lg transition-colors">
                查看详细报价
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ServicesPage