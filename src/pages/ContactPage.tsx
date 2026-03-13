import { useState } from 'react'
import { Mail, Phone, MapPin, Clock, MessageSquare, Send, CheckCircle, AlertCircle } from 'lucide-react'

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)

  const contactInfo = [
    {
      icon: <MapPin className="h-8 w-8 text-primary-600" />,
      title: '公司地址',
      details: ['天津市XX区XX路XX号', '设计创意大厦A座18层', '邮编：300000']
    },
    {
      icon: <Phone className="h-8 w-8 text-primary-600" />,
      title: '联系电话',
      details: ['客服热线：022-1234-5678', '业务咨询：022-8765-4321', '传真：022-1234-5679']
    },
    {
      icon: <Mail className="h-8 w-8 text-primary-600" />,
      title: '电子邮箱',
      details: ['业务咨询：contact@nobidesign.com', '设计合作：design@nobidesign.com', '人才招聘：hr@nobidesign.com']
    },
    {
      icon: <Clock className="h-8 w-8 text-primary-600" />,
      title: '工作时间',
      details: ['周一至周五：9:00 - 18:00', '周六：10:00 - 16:00', '周日及法定节假日休息']
    }
  ]

  const serviceOptions = [
    '平面设计',
    '广告设计',
    '室内设计',
    '工程设计',
    '品牌咨询',
    '其他需求'
  ]

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // 模拟表单提交
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setIsSubmitting(false)
    setSubmitSuccess(true)
    setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      service: '',
      message: ''
    })
    
    // 3秒后重置成功状态
    setTimeout(() => setSubmitSuccess(false), 3000)
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="gradient-bg section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              联系我们
            </h1>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
              我们期待与您合作！无论是设计咨询、项目合作还是其他需求，
              请随时通过以下方式联系我们，我们的团队将尽快给您回复。
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center card-hover"
              >
                <div className="mb-4 flex justify-center">{info.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{info.title}</h3>
                <div className="space-y-2">
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="text-gray-600 text-sm">{detail}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="flex items-center mb-8">
                <MessageSquare className="h-8 w-8 text-primary-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">发送消息</h2>
              </div>
              
              {submitSuccess && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                    <span className="text-green-700 font-medium">消息发送成功！</span>
                  </div>
                  <p className="text-green-600 text-sm mt-1">
                    我们已经收到您的消息，将在24小时内与您联系。
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      姓名 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                      placeholder="请输入您的姓名"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      邮箱 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                      placeholder="example@email.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      电话
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                      placeholder="请输入联系电话"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      公司名称
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                      placeholder="请输入公司名称"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    感兴趣的服务 <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors bg-white"
                  >
                    <option value="">请选择服务类型</option>
                    {serviceOptions.map((option, index) => (
                      <option key={index} value={option}>{option}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    详细需求 <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors resize-none"
                    placeholder="请详细描述您的需求或项目信息..."
                  />
                </div>

                <div className="flex items-center">
                  <AlertCircle className="h-4 w-4 text-gray-400 mr-2" />
                  <p className="text-sm text-gray-500">
                    提交即表示您同意我们的 <a href="#" className="text-primary-600 hover:underline">隐私政策</a> 和 <a href="#" className="text-primary-600 hover:underline">使用条款</a>
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full flex items-center justify-center"
                >
                  {isSubmitting ? (
                    <>
                      <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                      发送中...
                    </>
                  ) : (
                    <>
                      发送消息
                      <Send className="ml-2 h-5 w-5" />
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Map & Additional Info */}
            <div className="space-y-8">
              {/* Map Placeholder */}
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="h-64 bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                    <h3 className="text-lg font-bold text-gray-900">公司位置</h3>
                    <p className="text-gray-600 text-sm">天津市XX区XX路XX号设计创意大厦</p>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-gray-900 mb-4">交通指引</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center text-sm text-gray-600">
                      <span className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mr-3">1</span>
                      地铁：3号线XX站B出口步行5分钟
                    </li>
                    <li className="flex items-center text-sm text-gray-600">
                      <span className="w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center mr-3">2</span>
                      公交：123路、456路、789路至创意大厦站
                    </li>
                    <li className="flex items-center text-sm text-gray-600">
                      <span className="w-6 h-6 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mr-3">3</span>
                      自驾：园区提供地下停车场（前2小时免费）
                    </li>
                  </ul>
                </div>
              </div>

              {/* FAQ Section */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="font-bold text-gray-900 mb-6">常见问题</h3>
                <div className="space-y-4">
                  <div className="border-b border-gray-100 pb-4">
                    <h4 className="font-medium text-gray-900 mb-2">如何预约现场咨询？</h4>
                    <p className="text-sm text-gray-600">
                      请通过表单提交预约信息，我们的客服人员将在24小时内与您联系确认具体时间。
                    </p>
                  </div>
                  <div className="border-b border-gray-100 pb-4">
                    <h4 className="font-medium text-gray-900 mb-2">设计项目的报价标准？</h4>
                    <p className="text-sm text-gray-600">
                      设计费用根据项目复杂度、时间要求和具体服务内容而定。提交需求后我们会提供详细报价。
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">项目周期一般多久？</h4>
                    <p className="text-sm text-gray-600">
                      平面设计项目通常2-4周，室内设计项目根据规模不同，一般需要4-12周不等。
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Media & QR Code */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">关注我们</h2>
            <p className="text-gray-600 mb-8">
              关注我们的社交媒体平台，获取最新设计案例和行业资讯
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="h-32 bg-gradient-to-br from-blue-100 to-blue-50 rounded-lg mb-4 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-4xl">🌐</div>
                    <div className="text-sm text-gray-600 mt-2">官方网站</div>
                  </div>
                </div>
                <p className="text-gray-600 text-sm">www.nobidesign.com</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="h-32 bg-gradient-to-br from-green-100 to-green-50 rounded-lg mb-4 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-4xl">📱</div>
                    <div className="text-sm text-gray-600 mt-2">微信公众号</div>
                  </div>
                </div>
                <p className="text-gray-600 text-sm">扫描关注获取最新资讯</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="h-32 bg-gradient-to-br from-purple-100 to-purple-50 rounded-lg mb-4 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-4xl">💼</div>
                    <div className="text-sm text-gray-600 mt-2">商业合作</div>
                  </div>
                </div>
                <p className="text-gray-600 text-sm">partnership@nobidesign.com</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ContactPage