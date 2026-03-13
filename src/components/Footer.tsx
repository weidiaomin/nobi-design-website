import { Link } from 'react-router-dom'
import { Palette, Mail, Phone, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react'
import companyInfo from '../config/companyInfo'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-custom py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="bg-primary-500 p-2 rounded-lg">
                <Palette className="h-6 w-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-serif font-bold">{companyInfo.companyShortName}</span>
                <span className="text-sm text-gray-300">设计有限公司</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              专注提供{companyInfo.coreBusiness.slice(0, 3).join('、')}、
              {companyInfo.coreBusiness.slice(3).join('、')}等全方位设计解决方案。
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif font-bold text-lg mb-6">快速导航</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/"
                  className="text-gray-400 hover:text-primary-400 transition-colors flex items-center space-x-2"
                >
                  <span className="h-1 w-1 bg-gray-500 rounded-full"></span>
                  <span>首页</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-gray-400 hover:text-primary-400 transition-colors flex items-center space-x-2"
                >
                  <span className="h-1 w-1 bg-gray-500 rounded-full"></span>
                  <span>关于我们</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="text-gray-400 hover:text-primary-400 transition-colors flex items-center space-x-2"
                >
                  <span className="h-1 w-1 bg-gray-500 rounded-full"></span>
                  <span>产品服务</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-gray-400 hover:text-primary-400 transition-colors flex items-center space-x-2"
                >
                  <span className="h-1 w-1 bg-gray-500 rounded-full"></span>
                  <span>联系我们</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-serif font-bold text-lg mb-6">核心业务</h3>
            <ul className="space-y-3">
              {companyInfo.coreBusiness.map((business, index) => (
                <li key={index} className="text-gray-400 flex items-center space-x-2">
                  <span className="h-1 w-1 bg-gray-500 rounded-full"></span>
                  <span>{business}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-serif font-bold text-lg mb-6">联系我们</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-primary-400 flex-shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm">
                  {companyInfo.contact.address}
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-primary-400" />
                <span className="text-gray-400 text-sm">{companyInfo.contact.phone}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-primary-400" />
                <span className="text-gray-400 text-sm">{companyInfo.contact.email}</span>
              </li>
            </ul>
            <div className="flex space-x-4 mt-6">
              <a href={companyInfo.socialMedia.facebook} className="p-2 bg-gray-800 hover:bg-primary-600 rounded-lg transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href={companyInfo.socialMedia.instagram} className="p-2 bg-gray-800 hover:bg-primary-600 rounded-lg transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href={companyInfo.socialMedia.linkedin} className="p-2 bg-gray-800 hover:bg-primary-600 rounded-lg transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-500 text-sm">
            © {currentYear} {companyInfo.companyName} 版权所有
            <span className="mx-2">|</span>
            <a href="#" className="hover:text-primary-400 transition-colors">隐私政策</a>
            <span className="mx-2">|</span>
            <a href="#" className="hover:text-primary-400 transition-colors">使用条款</a>
          </p>
          <p className="text-gray-600 text-xs mt-2">
            津ICP备XXXXXXX号
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer