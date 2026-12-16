// // import React, { useContext, useState } from 'react'
// // import {
// //   CButton,
// //   CCard,
// //   CCardBody,
// //   CCardGroup,
// //   CCol,
// //   CContainer,
// //   CForm,
// //   CFormInput,
// //   CInputGroup,
// //   CInputGroupText,
// //   CRow,
// //   CAlert,
// //   CSpinner,
// //   CNav,
// //   CNavItem,
// //   CNavLink,
// //   CTabContent,
// //   CTabPane,
// // } from '@coreui/react'
// // import CIcon from '@coreui/icons-react'
// // import { cilEnvelopeClosed, cilFolderOpen, cilLockLocked, cilUser, cilPhone } from '@coreui/icons'
// // import backgroundImage from '../../../assets/images/background.jpg'
// // import logo from '../../../assets/images/logo.png'
// // import axiosInstance from 'src/axiosInstance'
// // import { useNavigate } from 'react-router-dom'
// // import './login.css'
// // // import { AuthContext } from 'src/context/AuthContext'
// // import * as Yup from 'yup'

// // const Login = () => {
// //   const [loading, setLoading] = useState(false)
// //   const [otpLoading, setOtpLoading] = useState(false)
// //   const [activeTab, setActiveTab] = useState(1)
// //   const [error, setError] = useState('')
// //   const [success, setSuccess] = useState('')
// //   const [mobile, setMobile] = useState('')
// //   const [email, setEmail] = useState('')
// //   const [mobileError, setMobileError] = useState('')
// //   const [emailError, setEmailError] = useState('')

// //   const navigate = useNavigate()

// //   // Validation schemas
// //   const mobileSchema = Yup.string()
// //     .matches(/^[0-9]{10}$/, 'Invalid mobile number (must be 10 digits)')
// //     .required('Mobile number is required')

// //   const emailSchema = Yup.string()
// //     .email('Invalid email address')
// //     .required('Email is required')

// //   const validateMobile = (value) => {
// //     try {
// //       mobileSchema.validateSync(value)
// //       setMobileError('')
// //       return true
// //     } catch (error) {
// //       setMobileError(error.message)
// //       return false
// //     }
// //   }

// //   const validateEmail = (value) => {
// //     try {
// //       emailSchema.validateSync(value)
// //       setEmailError('')
// //       return true
// //     } catch (error) {
// //       setEmailError(error.message)
// //       return false
// //     }
// //   }

// //   const handleMobileChange = (e) => {
// //     const value = e.target.value.replace(/[^0-9]/g, '')
// //     setMobile(value)
// //     if (value) validateMobile(value)
// //   }

// //   const handleEmailChange = (e) => {
// //     const value = e.target.value
// //     setEmail(value)
// //     if (value) validateEmail(value)
// //   }

// //   const handleMobileLogin = async (e) => {
// //     e.preventDefault()
// //     setError('')
// //     setSuccess('')

// //     if (!validateMobile(mobile)) {
// //       return
// //     }

// //     setLoading(true)
// //     try {
// //       const response = await axiosInstance.post('/auth/request-otp', {
// //         mobile: mobile
// //       })

// //       if (response.data.success) {
// //         localStorage.setItem('mobile', mobile)
// //         setSuccess('OTP sent successfully to your mobile number!')
// //         setTimeout(() => {
// //           navigate('/verify-otp')
// //         }, 1500)
// //       } else {
// //         setError('Failed to send OTP. Please try again.')
// //       }
// //     } catch (err) {
// //       setError(err.response?.data?.message || 'Something went wrong. Try again.')
// //     } finally {
// //       setLoading(false)
// //     }
// //   }

// //   const handleEmailLogin = async (e) => {
// //     e.preventDefault()
// //     setError('')
// //     setSuccess('')

// //     if (!validateEmail(email)) {
// //       return
// //     }

// //     setOtpLoading(true)
// //     try {
// //       const response = await axiosInstance.post('/auth/request-email-otp', {
// //         email: email
// //       })

// //       if (response.data.success) {
// //         localStorage.setItem('email', email)
// //         setSuccess('OTP sent successfully to your email!')
// //         setTimeout(() => {
// //           navigate('/verify-otp')
// //         }, 1500)
// //       } else {
// //         setError('Failed to send OTP. Please try again.')
// //       }
// //     } catch (err) {
// //       setError(err.response?.data?.message || 'Something went wrong. Try again.')
// //     } finally {
// //       setOtpLoading(false)
// //     }
// //   }

// //   const handleTabChange = (tab) => {
// //     setActiveTab(tab)
// //     setError('')
// //     setSuccess('')
// //     setMobileError('')
// //     setEmailError('')
// //   }

// //   return (
// //     <div
// //       className="min-vh-100 d-flex flex-row align-items-center"
// //       style={{
// //         backgroundImage: `url(${backgroundImage})`,
// //         backgroundSize: 'cover',
// //         backgroundPosition: 'center',
// //         backgroundRepeat: 'no-repeat',
// //       }}
// //     >
// //       <CContainer fluid>
// //         <CRow className="justify-content-center align-items-center min-vh-100">
// //           <CCol md={6} className="d-flex justify-content-center align-items-center">
// //             <div className="text-center text-white">
// //               <img
// //                 src={logo}
// //                 alt="Company Logo"
// //                 style={{ maxWidth: '450px', marginTop: '50px' }}
// //               />
// //               <h1 className="display-4 fw-bold">Gandhi TVS</h1>
// //               <p className="lead">Welcome to our Gandhi TVS</p>
// //             </div>
// //           </CCol>

// //           <CCol md={4} className="me-5">
// //             <CCardGroup>
// //               <CCard className="p-4 shadow login-card">
// //                 <CCardBody>
// //                   <p className="text-center">Sign in to start your session Login</p>
                
// //                   <CNav variant="tabs" className="mb-3">
// //                     <CNavItem className="login-tab-item">
// //                       <CNavLink
// //                         active={activeTab === 1}
// //                         onClick={() => handleTabChange(1)}
// //                       >
// //                         Mobile OTP
// //                       </CNavLink>
// //                     </CNavItem>
// //                     <CNavItem className="login-tab-item">
// //                       <CNavLink
// //                         active={activeTab === 2}
// //                         onClick={() => handleTabChange(2)}
// //                       >
// //                         Email OTP
// //                       </CNavLink>
// //                     </CNavItem>
// //                   </CNav>

// //                   {error && (
// //                     <CAlert color="danger" className="mb-3">
// //                       {error}
// //                     </CAlert>
// //                   )}
// //                   {success && (
// //                     <CAlert color="success" className="mb-3">
// //                       {success}
// //                     </CAlert>
// //                   )}

// //                   <CTabContent>
// //                     {/* Mobile OTP Form */}
// //                     <CTabPane visible={activeTab === 1}>
// //                       <CForm onSubmit={handleMobileLogin}>
// //                         <CInputGroup className="mb-3">
// //                           <CInputGroupText>
// //                             <CIcon icon={cilPhone} />
// //                           </CInputGroupText>
// //                           <CFormInput
// //                             type="text"
// //                             name="mobile"
// //                             placeholder="Mobile Number"
// //                             autoComplete="tel"
// //                             maxLength="10"
// //                             value={mobile}
// //                             onChange={handleMobileChange}
// //                             onBlur={() => validateMobile(mobile)}
// //                             required={activeTab === 1} // Only required when active
// //                           />
// //                         </CInputGroup>
// //                         {mobileError && (
// //                           <div className="text-danger small mb-3">{mobileError}</div>
// //                         )}
                        
// //                         <CRow className="text-end mt-3">
// //                           <CCol>
// //                             <CButton
// //                               className="px-4 login-button mb-2"
// //                               type="submit"
// //                               disabled={loading || !mobile || mobileError}
// //                             >
// //                               {loading ? (
// //                                 <>
// //                                   <CSpinner
// //                                     component="span"
// //                                     size="sm"
// //                                     aria-hidden="true"
// //                                   />
// //                                   <span className="ms-2">Sending OTP...</span>
// //                                 </>
// //                               ) : (
// //                                 'Send OTP'
// //                               )}
// //                             </CButton>
// //                           </CCol>
// //                         </CRow>
// //                       </CForm>
// //                     </CTabPane>

// //                     {/* Email OTP Form */}
// //                     <CTabPane visible={activeTab === 2}>
// //                       <CForm onSubmit={handleEmailLogin}>
// //                         <CInputGroup className="mb-3">
// //                           <CInputGroupText>
// //                             <CIcon icon={cilEnvelopeClosed} />
// //                           </CInputGroupText>
// //                           <CFormInput
// //                             type="email"
// //                             name="email"
// //                             placeholder="Enter your email"
// //                             value={email}
// //                             onChange={handleEmailChange}
// //                             onBlur={() => validateEmail(email)}
// //                             required={activeTab === 2} // Only required when active
// //                           />
// //                         </CInputGroup>
// //                         {emailError && (
// //                           <div className="text-danger small mb-3">{emailError}</div>
// //                         )}
                        
// //                         <CRow className="text-end mt-3">
// //                           <CCol>
// //                             <CButton
// //                               className="px-4 login-button"
// //                               type="submit"
// //                               disabled={otpLoading || !email || emailError}
// //                             >
// //                               {otpLoading ? (
// //                                 <>
// //                                   <CSpinner
// //                                     component="span"
// //                                     size="sm"
// //                                     aria-hidden="true"
// //                                   />
// //                                   <span className="ms-2">Sending OTP...</span>
// //                                 </>
// //                               ) : (
// //                                 'Send OTP'
// //                               )}
// //                             </CButton>
// //                           </CCol>
// //                         </CRow>
// //                       </CForm>
// //                     </CTabPane>
// //                   </CTabContent>

// //                   <hr />
// //                   <CRow>
// //                     <p className="footer-text">
// //                       Design and Developed by{' '}
// //                       <a href="https://softcrowdtechnologies.com/">
// //                         <span className="sub-footer">
// //                           Softcrowd Technologies
// //                         </span>
// //                       </a>
// //                     </p>
// //                   </CRow>
// //                 </CCardBody>
// //               </CCard>
// //             </CCardGroup>
// //           </CCol>
// //         </CRow>
// //       </CContainer>
// //     </div>
// //   )
// // }

// // export default Login




// import React, { useState } from 'react'
// import {
//   CButton,
//   CCard,
//   CCardBody,
//   CCardGroup,
//   CCol,
//   CContainer,
//   CForm,
//   CFormInput,
//   CInputGroup,
//   CInputGroupText,
//   CRow,
//   CAlert,
//   CSpinner,
//   CNav,
//   CNavItem,
//   CNavLink,
//   CTabContent,
//   CTabPane,
// } from '@coreui/react'
// import CIcon from '@coreui/icons-react'
// import { cilEnvelopeClosed, cilPhone } from '@coreui/icons'
// import backgroundImage from '../../../assets/images/background.jpg'
// import logo from '../../../assets/images/logo.png'
// import axiosInstance from 'src/axiosInstance'
// import { useNavigate } from 'react-router-dom'
// import './login.css'
// import * as Yup from 'yup'

// const Login = () => {
//   const [loading, setLoading] = useState(false)
//   const [activeTab, setActiveTab] = useState(1)
//   const [error, setError] = useState('')
//   const [success, setSuccess] = useState('')
//   const [mobile, setMobile] = useState('')
//   const [email, setEmail] = useState('')
//   const [mobileError, setMobileError] = useState('')
//   const [emailError, setEmailError] = useState('')

//   const navigate = useNavigate()

//   // Validation schemas
//   const mobileSchema = Yup.string()
//     .matches(/^[0-9]{10}$/, 'Invalid mobile number (must be 10 digits)')
//     .required('Mobile number is required')

//   const emailSchema = Yup.string()
//     .email('Invalid email address')
//     .required('Email is required')

//   const validateMobile = (value) => {
//     try {
//       mobileSchema.validateSync(value)
//       setMobileError('')
//       return true
//     } catch (error) {
//       setMobileError(error.message)
//       return false
//     }
//   }

//   const validateEmail = (value) => {
//     try {
//       emailSchema.validateSync(value)
//       setEmailError('')
//       return true
//     } catch (error) {
//       setEmailError(error.message)
//       return false
//     }
//   }

//   const handleMobileChange = (e) => {
//     const value = e.target.value.replace(/[^0-9]/g, '')
//     setMobile(value)
//     if (value) validateMobile(value)
//   }

//   const handleEmailChange = (e) => {
//     const value = e.target.value
//     setEmail(value)
//     if (value) validateEmail(value)
//   }

//   const handleMobileLogin = async (e) => {
//     e.preventDefault()
//     setError('')
//     setSuccess('')

//     if (!validateMobile(mobile)) {
//       return
//     }

//     setLoading(true)
//     try {
//       const response = await axiosInstance.post('/auth/request-otp', {
//         login: mobile, // Changed from "mobile" to "login"
//         otpMethod: 'SMS' // Added otpMethod field
//       })

//       if (response.data.success) {
//         localStorage.setItem('login', mobile)
//         localStorage.setItem('otpMethod', 'SMS')
//         setSuccess('OTP sent successfully to your mobile number!')
//         setTimeout(() => {
//           navigate('/verify-otp')
//         }, 1500)
//       } else {
//         setError('Failed to send OTP. Please try again.')
//       }
//     } catch (err) {
//       setError(err.response?.data?.message || 'Something went wrong. Try again.')
//     } finally {
//       setLoading(false)
//     }
//   }

//   const handleEmailLogin = async (e) => {
//     e.preventDefault()
//     setError('')
//     setSuccess('')

//     if (!validateEmail(email)) {
//       return
//     }

//     setLoading(true)
//     try {
//       const response = await axiosInstance.post('/auth/request-otp', {
//         login: email, // Changed from "email" to "login"
//         otpMethod: 'EMAIL' // Added otpMethod field
//       })

//       if (response.data.success) {
//         localStorage.setItem('login', email)
//         localStorage.setItem('otpMethod', 'EMAIL')
//         setSuccess('OTP sent successfully to your email!')
//         setTimeout(() => {
//           navigate('/verify-otp')
//         }, 1500)
//       } else {
//         setError('Failed to send OTP. Please try again.')
//       }
//     } catch (err) {
//       setError(err.response?.data?.message || 'Something went wrong. Try again.')
//     } finally {
//       setLoading(false)
//     }
//   }

//   const handleTabChange = (tab) => {
//     setActiveTab(tab)
//     setError('')
//     setSuccess('')
//     setMobileError('')
//     setEmailError('')
//   }

//   return (
//     <div
//       className="min-vh-100 d-flex flex-row align-items-center"
//       style={{
//         backgroundImage: `url(${backgroundImage})`,
//         backgroundSize: 'cover',
//         backgroundPosition: 'center',
//         backgroundRepeat: 'no-repeat',
//       }}
//     >
//       <CContainer fluid>
//         <CRow className="justify-content-center align-items-center min-vh-100">
//           <CCol md={6} className="d-flex justify-content-center align-items-center">
//             <div className="text-center text-white">
//               <img
//                 src={logo}
//                 alt="Company Logo"
//                 style={{ maxWidth: '450px', marginTop: '50px' }}
//               />
//               <h1 className="display-4 fw-bold">Gandhi TVS</h1>
//               <p className="lead">Welcome to our Gandhi TVS</p>
//             </div>
//           </CCol>

//           <CCol md={4} className="me-5">
//             <CCardGroup>
//               <CCard className="p-4 shadow login-card">
//                 <CCardBody>
//                   <p className="text-center">Sign in to start your session Login</p>
                
//                   <CNav variant="tabs" className="mb-3">
//                     <CNavItem className="login-tab-item">
//                       <CNavLink
//                         active={activeTab === 1}
//                         onClick={() => handleTabChange(1)}
//                       >
//                         Mobile OTP
//                       </CNavLink>
//                     </CNavItem>
//                     <CNavItem className="login-tab-item">
//                       <CNavLink
//                         active={activeTab === 2}
//                         onClick={() => handleTabChange(2)}
//                       >
//                         Email OTP
//                       </CNavLink>
//                     </CNavItem>
//                   </CNav>

//                   {error && (
//                     <CAlert color="danger" className="mb-3">
//                       {error}
//                     </CAlert>
//                   )}
//                   {success && (
//                     <CAlert color="success" className="mb-3">
//                       {success}
//                     </CAlert>
//                   )}

//                   <CTabContent>
//                     {/* Mobile OTP Form */}
//                     <CTabPane visible={activeTab === 1}>
//                       <CForm onSubmit={handleMobileLogin}>
//                         <CInputGroup className="mb-3">
//                           <CInputGroupText>
//                             <CIcon icon={cilPhone} />
//                           </CInputGroupText>
//                           <CFormInput
//                             type="text"
//                             name="mobile"
//                             placeholder="Mobile Number"
//                             autoComplete="tel"
//                             maxLength="10"
//                             value={mobile}
//                             onChange={handleMobileChange}
//                             onBlur={() => validateMobile(mobile)}
//                             required={activeTab === 1}
//                           />
//                         </CInputGroup>
//                         {mobileError && (
//                           <div className="text-danger small mb-3">{mobileError}</div>
//                         )}
                        
//                         <CRow className="text-end mt-3">
//                           <CCol>
//                             <CButton
//                               className="px-4 login-button mb-2"
//                               type="submit"
//                               disabled={loading || !mobile || mobileError}
//                             >
//                               {loading ? (
//                                 <>
//                                   <CSpinner
//                                     component="span"
//                                     size="sm"
//                                     aria-hidden="true"
//                                   />
//                                   <span className="ms-2">Sending OTP...</span>
//                                 </>
//                               ) : (
//                                 'Send OTP'
//                               )}
//                             </CButton>
//                           </CCol>
//                         </CRow>
//                       </CForm>
//                     </CTabPane>

//                     {/* Email OTP Form */}
//                     <CTabPane visible={activeTab === 2}>
//                       <CForm onSubmit={handleEmailLogin}>
//                         <CInputGroup className="mb-3">
//                           <CInputGroupText>
//                             <CIcon icon={cilEnvelopeClosed} />
//                           </CInputGroupText>
//                           <CFormInput
//                             type="email"
//                             name="email"
//                             placeholder="Enter your email"
//                             value={email}
//                             onChange={handleEmailChange}
//                             onBlur={() => validateEmail(email)}
//                             required={activeTab === 2}
//                           />
//                         </CInputGroup>
//                         {emailError && (
//                           <div className="text-danger small mb-3">{emailError}</div>
//                         )}
                        
//                         <CRow className="text-end mt-3">
//                           <CCol>
//                             <CButton
//                               className="px-4 login-button"
//                               type="submit"
//                               disabled={loading || !email || emailError}
//                             >
//                               {loading ? (
//                                 <>
//                                   <CSpinner
//                                     component="span"
//                                     size="sm"
//                                     aria-hidden="true"
//                                   />
//                                   <span className="ms-2">Sending OTP...</span>
//                                 </>
//                               ) : (
//                                 'Send OTP'
//                               )}
//                             </CButton>
//                           </CCol>
//                         </CRow>
//                       </CForm>
//                     </CTabPane>
//                   </CTabContent>

//                   <hr />
//                   <CRow>
//                     <p className="footer-text">
//                       Design and Developed by{' '}
//                       <a href="https://softcrowdtechnologies.com/">
//                         <span className="sub-footer">
//                           Softcrowd Technologies
//                         </span>
//                       </a>
//                     </p>
//                   </CRow>
//                 </CCardBody>
//               </CCard>
//             </CCardGroup>
//           </CCol>
//         </CRow>
//       </CContainer>
//     </div>
//   )
// }

// export default Login










// // import React, { useState, useEffect } from 'react'
// // import {
// //   CButton,
// //   CCard,
// //   CCardBody,
// //   CCardGroup,
// //   CCol,
// //   CContainer,
// //   CForm,
// //   CFormInput,
// //   CInputGroup,
// //   CInputGroupText,
// //   CRow,
// //   CAlert,
// //   CSpinner,
// //   CNav,
// //   CNavItem,
// //   CNavLink,
// //   CTabContent,
// //   CTabPane,
// // } from '@coreui/react'
// // import CIcon from '@coreui/icons-react'
// // import { cilEnvelopeClosed, cilPhone } from '@coreui/icons'
// // import backgroundImage from '../../../assets/images/background.jpg'
// // import logo from '../../../assets/images/logo.png'
// // import axiosInstance from 'src/axiosInstance'
// // import { useNavigate } from 'react-router-dom'
// // import './login.css'
// // import * as Yup from 'yup'

// // const Login = () => {
// //   const [loading, setLoading] = useState(false)
// //   const [activeTab, setActiveTab] = useState(1)
// //   const [error, setError] = useState('')
// //   const [success, setSuccess] = useState('')
// //   const [mobile, setMobile] = useState('')
// //   const [email, setEmail] = useState('')
// //   const [mobileError, setMobileError] = useState('')
// //   const [emailError, setEmailError] = useState('')
// //   const [wallpaper, setWallpaper] = useState(null)
// //   const [wallpaperLoading, setWallpaperLoading] = useState(true)

// //   const navigate = useNavigate()
// //   const API_BASE_URL = 'https://gandhitvs.in/dealership-management/api/v1'

// //   // Fetch wallpaper on component mount
// //   useEffect(() => {
// //     fetchWallpaper()
// //   }, [])

// //   const fetchWallpaper = async () => {
// //     try {
// //       setWallpaperLoading(true)
// //       const response = await axiosInstance.get('/wallpaper')
      
// //       if (response.data.success && response.data.data.wallpapers.length > 0) {
// //         // Get the first active wallpaper or sort by displayOrder
// //         const activeWallpapers = response.data.data.wallpapers.filter(
// //           wp => wp.isActive
// //         )
        
// //         if (activeWallpapers.length > 0) {
// //           // Sort by displayOrder if needed
// //           const sortedWallpapers = activeWallpapers.sort(
// //             (a, b) => a.displayOrder - b.displayOrder
// //           )
          
// //           // Set the first wallpaper as background
// //           const wallpaperImage = `${API_BASE_URL}${sortedWallpapers[0].image}`
// //           setWallpaper(wallpaperImage)
// //         } else {
// //           // No active wallpapers, use default
// //           setWallpaper(null)
// //         }
// //       } else {
// //         // Empty response, use default
// //         setWallpaper(null)
// //       }
// //     } catch (err) {
// //       console.error('Error fetching wallpaper:', err)
// //       // On error, use default background
// //       setWallpaper(null)
// //     } finally {
// //       setWallpaperLoading(false)
// //     }
// //   }

// //   // Validation schemas
// //   const mobileSchema = Yup.string()
// //     .matches(/^[0-9]{10}$/, 'Invalid mobile number (must be 10 digits)')
// //     .required('Mobile number is required')

// //   const emailSchema = Yup.string()
// //     .email('Invalid email address')
// //     .required('Email is required')

// //   const validateMobile = (value) => {
// //     try {
// //       mobileSchema.validateSync(value)
// //       setMobileError('')
// //       return true
// //     } catch (error) {
// //       setMobileError(error.message)
// //       return false
// //     }
// //   }

// //   const validateEmail = (value) => {
// //     try {
// //       emailSchema.validateSync(value)
// //       setEmailError('')
// //       return true
// //     } catch (error) {
// //       setEmailError(error.message)
// //       return false
// //     }
// //   }

// //   const handleMobileChange = (e) => {
// //     const value = e.target.value.replace(/[^0-9]/g, '')
// //     setMobile(value)
// //     if (value) validateMobile(value)
// //   }

// //   const handleEmailChange = (e) => {
// //     const value = e.target.value
// //     setEmail(value)
// //     if (value) validateEmail(value)
// //   }

// //   const handleMobileLogin = async (e) => {
// //     e.preventDefault()
// //     setError('')
// //     setSuccess('')

// //     if (!validateMobile(mobile)) {
// //       return
// //     }

// //     setLoading(true)
// //     try {
// //       const response = await axiosInstance.post('/auth/request-otp', {
// //         login: mobile,
// //         otpMethod: 'SMS'
// //       })

// //       if (response.data.success) {
// //         localStorage.setItem('login', mobile)
// //         localStorage.setItem('otpMethod', 'SMS')
// //         setSuccess('OTP sent successfully to your mobile number!')
// //         setTimeout(() => {
// //           navigate('/verify-otp')
// //         }, 1500)
// //       } else {
// //         setError('Failed to send OTP. Please try again.')
// //       }
// //     } catch (err) {
// //       setError(err.response?.data?.message || 'Something went wrong. Try again.')
// //     } finally {
// //       setLoading(false)
// //     }
// //   }

// //   const handleEmailLogin = async (e) => {
// //     e.preventDefault()
// //     setError('')
// //     setSuccess('')

// //     if (!validateEmail(email)) {
// //       return
// //     }

// //     setLoading(true)
// //     try {
// //       const response = await axiosInstance.post('/auth/request-otp', {
// //         login: email,
// //         otpMethod: 'EMAIL'
// //       })

// //       if (response.data.success) {
// //         localStorage.setItem('login', email)
// //         localStorage.setItem('otpMethod', 'EMAIL')
// //         setSuccess('OTP sent successfully to your email!')
// //         setTimeout(() => {
// //           navigate('/verify-otp')
// //         }, 1500)
// //       } else {
// //         setError('Failed to send OTP. Please try again.')
// //       }
// //     } catch (err) {
// //       setError(err.response?.data?.message || 'Something went wrong. Try again.')
// //     } finally {
// //       setLoading(false)
// //     }
// //   }

// //   const handleTabChange = (tab) => {
// //     setActiveTab(tab)
// //     setError('')
// //     setSuccess('')
// //     setMobileError('')
// //     setEmailError('')
// //   }

// //   // Show loading state while fetching wallpaper
// //   if (wallpaperLoading) {
// //     return (
// //       <div className="min-vh-100 d-flex justify-content-center align-items-center">
// //         <CSpinner color="primary" />
// //       </div>
// //     )
// //   }

// //   return (
// //     <div
// //       className="min-vh-100 d-flex flex-row align-items-center"
// //       style={{
// //         backgroundImage: `url(${wallpaper || backgroundImage})`,
// //         backgroundSize: 'cover',
// //         backgroundPosition: 'center',
// //         backgroundRepeat: 'no-repeat',
// //         transition: 'background-image 0.3s ease-in-out'
// //       }}
// //     >
// //       <CContainer fluid>
// //         <CRow className="justify-content-center align-items-center min-vh-100">
// //           <CCol md={6} className="d-flex justify-content-center align-items-center">
// //             <div className="text-center text-white">
// //               <img
// //                 src={logo}
// //                 alt="Company Logo"
// //                 style={{ maxWidth: '450px', marginTop: '50px' }}
// //               />
// //               <h1 className="display-4 fw-bold">Gandhi TVS</h1>
// //               <p className="lead">Welcome to our Gandhi TVS</p>
// //             </div>
// //           </CCol>

// //           <CCol md={4} className="me-5">
// //             <CCardGroup>
// //               <CCard className="p-4 shadow login-card">
// //                 <CCardBody>
// //                   <p className="text-center">Sign in to start your session Login</p>
                
// //                   <CNav variant="tabs" className="mb-3">
// //                     <CNavItem className="login-tab-item">
// //                       <CNavLink
// //                         active={activeTab === 1}
// //                         onClick={() => handleTabChange(1)}
// //                       >
// //                         Mobile OTP
// //                       </CNavLink>
// //                     </CNavItem>
// //                     <CNavItem className="login-tab-item">
// //                       <CNavLink
// //                         active={activeTab === 2}
// //                         onClick={() => handleTabChange(2)}
// //                       >
// //                         Email OTP
// //                       </CNavLink>
// //                     </CNavItem>
// //                   </CNav>

// //                   {error && (
// //                     <CAlert color="danger" className="mb-3">
// //                       {error}
// //                     </CAlert>
// //                   )}
// //                   {success && (
// //                     <CAlert color="success" className="mb-3">
// //                       {success}
// //                     </CAlert>
// //                   )}

// //                   <CTabContent>
// //                     {/* Mobile OTP Form */}
// //                     <CTabPane visible={activeTab === 1}>
// //                       <CForm onSubmit={handleMobileLogin}>
// //                         <CInputGroup className="mb-3">
// //                           <CInputGroupText>
// //                             <CIcon icon={cilPhone} />
// //                           </CInputGroupText>
// //                           <CFormInput
// //                             type="text"
// //                             name="mobile"
// //                             placeholder="Mobile Number"
// //                             autoComplete="tel"
// //                             maxLength="10"
// //                             value={mobile}
// //                             onChange={handleMobileChange}
// //                             onBlur={() => validateMobile(mobile)}
// //                             required={activeTab === 1}
// //                           />
// //                         </CInputGroup>
// //                         {mobileError && (
// //                           <div className="text-danger small mb-3">{mobileError}</div>
// //                         )}
                        
// //                         <CRow className="text-end mt-3">
// //                           <CCol>
// //                             <CButton
// //                               className="px-4 login-button mb-2"
// //                               type="submit"
// //                               disabled={loading || !mobile || mobileError}
// //                             >
// //                               {loading ? (
// //                                 <>
// //                                   <CSpinner
// //                                     component="span"
// //                                     size="sm"
// //                                     aria-hidden="true"
// //                                   />
// //                                   <span className="ms-2">Sending OTP...</span>
// //                                 </>
// //                               ) : (
// //                                 'Send OTP'
// //                               )}
// //                             </CButton>
// //                           </CCol>
// //                         </CRow>
// //                       </CForm>
// //                     </CTabPane>

// //                     {/* Email OTP Form */}
// //                     <CTabPane visible={activeTab === 2}>
// //                       <CForm onSubmit={handleEmailLogin}>
// //                         <CInputGroup className="mb-3">
// //                           <CInputGroupText>
// //                             <CIcon icon={cilEnvelopeClosed} />
// //                           </CInputGroupText>
// //                           <CFormInput
// //                             type="email"
// //                             name="email"
// //                             placeholder="Enter your email"
// //                             value={email}
// //                             onChange={handleEmailChange}
// //                             onBlur={() => validateEmail(email)}
// //                             required={activeTab === 2}
// //                           />
// //                         </CInputGroup>
// //                         {emailError && (
// //                           <div className="text-danger small mb-3">{emailError}</div>
// //                         )}
                        
// //                         <CRow className="text-end mt-3">
// //                           <CCol>
// //                             <CButton
// //                               className="px-4 login-button"
// //                               type="submit"
// //                               disabled={loading || !email || emailError}
// //                             >
// //                               {loading ? (
// //                                 <>
// //                                   <CSpinner
// //                                     component="span"
// //                                     size="sm"
// //                                     aria-hidden="true"
// //                                   />
// //                                   <span className="ms-2">Sending OTP...</span>
// //                                 </>
// //                               ) : (
// //                                 'Send OTP'
// //                               )}
// //                             </CButton>
// //                           </CCol>
// //                         </CRow>
// //                       </CForm>
// //                     </CTabPane>
// //                   </CTabContent>

// //                   <hr />
// //                   <CRow>
// //                     <p className="footer-text">
// //                       Design and Developed by{' '}
// //                       <a href="https://softcrowdtechnologies.com/">
// //                         <span className="sub-footer">
// //                           Softcrowd Technologies
// //                         </span>
// //                       </a>
// //                     </p>
// //                   </CRow>
// //                 </CCardBody>
// //               </CCard>
// //             </CCardGroup>
// //           </CCol>
// //         </CRow>
// //       </CContainer>
// //     </div>
// //   )
// // }

// // export default Login






import React, { useState, useEffect } from 'react'
import {
  CButton,
  CCard,
  CCardBody,
  CCardGroup,
  CCol,
  CContainer,
  CForm,
  CFormInput,
  CInputGroup,
  CInputGroupText,
  CRow,
  CAlert,
  CSpinner,
  CNav,
  CNavItem,
  CNavLink,
  CTabContent,
  CTabPane,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilEnvelopeClosed, cilPhone, cilBuilding } from '@coreui/icons'
import logo from '../../../assets/images/softcrowd-logo-new.png'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import './login.css'
import * as Yup from 'yup'

const Login = () => {
  const [loading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState(1)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [mobile, setMobile] = useState('')
  const [email, setEmail] = useState('')
  const [tenantCode, setTenantCode] = useState('')
  const [mobileError, setMobileError] = useState('')
  const [emailError, setEmailError] = useState('')
  const [tenantError, setTenantError] = useState('')
  const [backgroundImage, setBackgroundImage] = useState('')
  const [imageLoading, setImageLoading] = useState(true)

  const navigate = useNavigate()
  const baseURL = 'https://gandhitvs.in/dealership-management/api/v1'

  // Fetch active wallpaper on component mount
  useEffect(() => {
    fetchActiveWallpaper()
  }, [])

  const fetchActiveWallpaper = async () => {
    try {
      setImageLoading(true)
      const response = await axios.get(`${baseURL}/wallpapers/active`, {
        headers: {
          'Content-Type': 'application/json',
        },
      })

      if (response.data.success && response.data.data.image_url) {
        setBackgroundImage(response.data.data.image_url)
      } else {
        // Fallback to default background if no active wallpaper found
        setBackgroundImage(require('../../../assets/images/background.jpg'))
      }
    } catch (error) {
      console.error('Error fetching active wallpaper:', error)
      // Fallback to default background image
      setBackgroundImage(require('../../../assets/images/background.jpg'))
    } finally {
      setImageLoading(false)
    }
  }

  // Validation schemas
  const mobileSchema = Yup.string()
    .matches(/^[0-9]{10}$/, 'Invalid mobile number (must be 10 digits)')
    .required('Mobile number is required')

  const emailSchema = Yup.string()
    .email('Invalid email address')
    .required('Email is required')

  const tenantSchema = Yup.string()
    .trim()
    .required('Tenant code is required')
    .matches(
      /^[A-Za-z0-9-_]+$/,
      'Tenant code can only contain letters, numbers, hyphens and underscores',
    )

  const validateMobile = (value) => {
    try {
      mobileSchema.validateSync(value)
      setMobileError('')
      return true
    } catch (error) {
      setMobileError(error.message)
      return false
    }
  }

  const validateEmail = (value) => {
    try {
      emailSchema.validateSync(value)
      setEmailError('')
      return true
    } catch (error) {
      setEmailError(error.message)
      return false
    }
  }

  const validateTenant = (value) => {
    try {
      tenantSchema.validateSync(value)
      setTenantError('')
      return true
    } catch (error) {
      setTenantError(error.message)
      return false
    }
  }

  const handleMobileChange = (e) => {
    const value = e.target.value.replace(/[^0-9]/g, '')
    setMobile(value)
    if (value) validateMobile(value)
  }

  const handleEmailChange = (e) => {
    const value = e.target.value
    setEmail(value)
    if (value) validateEmail(value)
  }

  const handleTenantChange = (e) => {
    const value = e.target.value.toUpperCase()
    setTenantCode(value)
    if (value) validateTenant(value)
  }

  const handleMobileLogin = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    const isTenantValid = validateTenant(tenantCode)
    const isMobileValid = validateMobile(mobile)

    if (!isTenantValid || !isMobileValid) {
      return
    }

    setLoading(true)
    try {
      const response = await axios.post(
        `${baseURL}/auth/request-otp`,
        {
          login: mobile,
          otpMethod: 'SMS',
        },
        {
          headers: {
            'Content-Type': 'application/json',
            'x-tenant-code': tenantCode.trim(),
          },
        },
      )

      if (response.data.success) {
        localStorage.setItem('login', mobile)
        localStorage.setItem('otpMethod', 'SMS')
        localStorage.setItem('tenantCode', tenantCode.trim())
        // ✅ Flag so AppHeader auto-opens notifications after login
        localStorage.setItem('openNotificationsAfterLogin', 'true')
        setSuccess('OTP sent successfully to your mobile number!')
        setTimeout(() => {
          navigate('/verify-otp')
        }, 1500)
      } else {
        setError('Failed to send OTP. Please try again.')
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleEmailLogin = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    const isTenantValid = validateTenant(tenantCode)
    const isEmailValid = validateEmail(email)

    if (!isTenantValid || !isEmailValid) {
      return
    }

    setLoading(true)
    try {
      const response = await axios.post(
        `${baseURL}/auth/request-otp`,
        {
          login: email,
          otpMethod: 'EMAIL',
        },
        {
          headers: {
            'Content-Type': 'application/json',
            'x-tenant-code': tenantCode.trim(),
          },
        },
      )

      if (response.data.success) {
        localStorage.setItem('login', email)
        localStorage.setItem('otpMethod', 'EMAIL')
        localStorage.setItem('tenantCode', tenantCode.trim())
        // ✅ Flag so AppHeader auto-opens notifications after login
        localStorage.setItem('openNotificationsAfterLogin', 'true')
        setSuccess('OTP sent successfully to your email!')
        setTimeout(() => {
          navigate('/verify-otp')
        }, 1500)
      } else {
        setError('Failed to send OTP. Please try again.')
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleTabChange = (tab) => {
    setActiveTab(tab)
    setError('')
    setSuccess('')
    setMobileError('')
    setEmailError('')
  }

  if (imageLoading) {
    return (
      <div
        className="min-vh-100 d-flex flex-row align-items-center justify-content-center"
        style={{
          backgroundColor: '#f0f0f0',
        }}
      >
        <CSpinner color="primary" size="lg" />
      </div>
    )
  }

  return (
    <div
      className="min-vh-100 d-flex flex-row align-items-center"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: '100% 100%',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        transition: 'background-image 0.5s ease-in-out',
      }}
    >
      {/* Add a semi-transparent overlay for better text readability */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          zIndex: 0,
        }}
      />

      <CContainer fluid style={{ position: 'relative', zIndex: 1 }}>
        <CRow className="justify-content-center align-items-center min-vh-100">
          <CCol md={6} className="d-flex justify-content-center align-items-center">
            <div className="text-center text-white">
              <img
                src={logo}
                alt="Company Logo"
                style={{ maxWidth: '450px', marginTop: '50px' }}
              />

              <p className="lead">Welcome to our Dealership Management</p>
            </div>
          </CCol>

          <CCol md={4} className="me-5">
            <CCardGroup>
              <CCard
                className="p-4 shadow login-card"
                style={{ backgroundColor: 'rgba(255, 255, 255, 0.95)' }}
              >
                <CCardBody>
                  <p className="text-center">
                    Sign in to start your session Login
                  </p>

                  {/* Tenant Code - required for all requests */}
                  <CInputGroup className="mb-2">
                    <CInputGroupText>
                      <CIcon icon={cilBuilding} />
                    </CInputGroupText>
                    <CFormInput
                      type="text"
                      name="tenantCode"
                      placeholder="Tenant Code (e.g. TEN-LEGACY)"
                      value={tenantCode}
                      onChange={handleTenantChange}
                      onBlur={() => validateTenant(tenantCode)}
                      required
                    />
                  </CInputGroup>
                  {tenantError && (
                    <div className="text-danger small mb-3">{tenantError}</div>
                  )}

                  <CNav variant="tabs" className="mb-3">
                    <CNavItem className="login-tab-item">
                      <CNavLink
                        active={activeTab === 1}
                        onClick={() => handleTabChange(1)}
                      >
                        Mobile OTP
                      </CNavLink>
                    </CNavItem>
                    <CNavItem className="login-tab-item">
                      <CNavLink
                        active={activeTab === 2}
                        onClick={() => handleTabChange(2)}
                      >
                        Email OTP
                      </CNavLink>
                    </CNavItem>
                  </CNav>

                  {error && (
                    <CAlert color="danger" className="mb-3">
                      {error}
                    </CAlert>
                  )}
                  {success && (
                    <CAlert color="success" className="mb-3">
                      {success}
                    </CAlert>
                  )}

                  <CTabContent>
                    {/* Mobile OTP Form */}
                    <CTabPane visible={activeTab === 1}>
                      <CForm onSubmit={handleMobileLogin}>
                        <CInputGroup className="mb-3">
                          <CInputGroupText>
                            <CIcon icon={cilPhone} />
                          </CInputGroupText>
                          <CFormInput
                            type="text"
                            name="mobile"
                            placeholder="Mobile Number"
                            autoComplete="tel"
                            maxLength="10"
                            value={mobile}
                            onChange={handleMobileChange}
                            onBlur={() => validateMobile(mobile)}
                            required={activeTab === 1}
                          />
                        </CInputGroup>
                        {mobileError && (
                          <div className="text-danger small mb-3">
                            {mobileError}
                          </div>
                        )}

                        <CRow className="text-end mt-3">
                          <CCol>
                            <CButton
                              className="px-4 login-button mb-2"
                              type="submit"
                              disabled={
                                loading ||
                                !mobile ||
                                !tenantCode ||
                                mobileError ||
                                tenantError
                              }
                            >
                              {loading ? (
                                <>
                                  <CSpinner
                                    component="span"
                                    size="sm"
                                    aria-hidden="true"
                                  />
                                  <span className="ms-2">Sending OTP...</span>
                                </>
                              ) : (
                                'Send OTP'
                              )}
                            </CButton>
                          </CCol>
                        </CRow>
                      </CForm>
                    </CTabPane>

                    {/* Email OTP Form */}
                    <CTabPane visible={activeTab === 2}>
                      <CForm onSubmit={handleEmailLogin}>
                        <CInputGroup className="mb-3">
                          <CInputGroupText>
                            <CIcon icon={cilEnvelopeClosed} />
                          </CInputGroupText>
                          <CFormInput
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={handleEmailChange}
                            onBlur={() => validateEmail(email)}
                            required={activeTab === 2}
                          />
                        </CInputGroup>
                        {emailError && (
                          <div className="text-danger small mb-3">
                            {emailError}
                          </div>
                        )}

                        <CRow className="text-end mt-3">
                          <CCol>
                            <CButton
                              className="px-4 login-button"
                              type="submit"
                              disabled={
                                loading ||
                                !email ||
                                !tenantCode ||
                                emailError ||
                                tenantError
                              }
                            >
                              {loading ? (
                                <>
                                  <CSpinner
                                    component="span"
                                    size="sm"
                                    aria-hidden="true"
                                  />
                                  <span className="ms-2">Sending OTP...</span>
                                </>
                              ) : (
                                'Send OTP'
                              )}
                            </CButton>
                          </CCol>
                        </CRow>
                      </CForm>
                    </CTabPane>
                  </CTabContent>

                  <hr />
                  <CRow>
                    <p className="footer-text">
                      Design and Developed by{' '}
                      <a href="https://softcrowdtechnologies.com/">
                        <span className="sub-footer">
                          Softcrowd Technologies
                        </span>
                      </a>
                    </p>
                  </CRow>
                </CCardBody>
              </CCard>
            </CCardGroup>
          </CCol>
        </CRow>
      </CContainer>
    </div>
  )
}

export default Login




// import React, { useState, useEffect } from 'react'
// import {
//   CButton,
//   CCard,
//   CCardBody,
//   CCardGroup,
//   CCol,
//   CContainer,
//   CForm,
//   CFormInput,
//   CInputGroup,
//   CInputGroupText,
//   CRow,
//   CAlert,
//   CSpinner,
//   CNav,
//   CNavItem,
//   CNavLink,
//   CTabContent,
//   CTabPane,
// } from '@coreui/react'
// import CIcon from '@coreui/icons-react'
// import { cilEnvelopeClosed, cilPhone } from '@coreui/icons'
// import logo from '../../../assets/images/logo.png'
// import axios from 'axios'
// import { useNavigate } from 'react-router-dom'
// import './login.css'
// import * as Yup from 'yup'

// const Login = () => {
//   const [loading, setLoading] = useState(false)
//   const [activeTab, setActiveTab] = useState(1)
//   const [error, setError] = useState('')
//   const [success, setSuccess] = useState('')
//   const [mobile, setMobile] = useState('')
//   const [email, setEmail] = useState('')
//   const [mobileError, setMobileError] = useState('')
//   const [emailError, setEmailError] = useState('')
//   const [backgroundImage, setBackgroundImage] = useState('')
//   const [imageLoading, setImageLoading] = useState(true)

//   const navigate = useNavigate()
//   const baseURL = 'https://gandhitvs.in/dealership-management/api/v1'

//   // Fetch active wallpaper on component mount
//   useEffect(() => {
//     fetchActiveWallpaper()
//   }, [])

//   const fetchActiveWallpaper = async () => {
//     try {
//       setImageLoading(true)
//       const response = await axios.get(`${baseURL}/wallpapers/active`, {
//         headers: {
//           'Content-Type': 'application/json',
//         }
//       })
      
//       if (response.data.success && response.data.data) {
//         // Find the wallpaper with screen_name "login"
//         const loginWallpaper = response.data.data.find(
//           wallpaper => wallpaper.screen_name === 'login' && wallpaper.is_active === true
//         )
        
//         if (loginWallpaper && loginWallpaper.image_url) {
//           setBackgroundImage(loginWallpaper.image_url)
//         } else {
//           // Fallback to default background if no login wallpaper found
//           console.log('No active wallpaper found for login screen')
//           setBackgroundImage(require('../../../assets/images/background.jpg'))
//         }
//       } else {
//         // Fallback to default background if no active wallpaper found
//         setBackgroundImage(require('../../../assets/images/background.jpg'))
//       }
//     } catch (error) {
//       console.error('Error fetching active wallpaper:', error)
//       // Fallback to default background image
//       setBackgroundImage(require('../../../assets/images/background.jpg'))
//     } finally {
//       setImageLoading(false)
//     }
//   }

//   // Validation schemas
//   const mobileSchema = Yup.string()
//     .matches(/^[0-9]{10}$/, 'Invalid mobile number (must be 10 digits)')
//     .required('Mobile number is required')

//   const emailSchema = Yup.string()
//     .email('Invalid email address')
//     .required('Email is required')

//   const validateMobile = (value) => {
//     try {
//       mobileSchema.validateSync(value)
//       setMobileError('')
//       return true
//     } catch (error) {
//       setMobileError(error.message)
//       return false
//     }
//   }

//   const validateEmail = (value) => {
//     try {
//       emailSchema.validateSync(value)
//       setEmailError('')
//       return true
//     } catch (error) {
//       setEmailError(error.message)
//       return false
//     }
//   }

//   const handleMobileChange = (e) => {
//     const value = e.target.value.replace(/[^0-9]/g, '')
//     setMobile(value)
//     if (value) validateMobile(value)
//   }

//   const handleEmailChange = (e) => {
//     const value = e.target.value
//     setEmail(value)
//     if (value) validateEmail(value)
//   }

//   const handleMobileLogin = async (e) => {
//     e.preventDefault()
//     setError('')
//     setSuccess('')

//     if (!validateMobile(mobile)) {
//       return
//     }

//     setLoading(true)
//     try {
//       const response = await axios.post(`${baseURL}/auth/request-otp`, {
//         login: mobile,
//         otpMethod: 'SMS'
//       })

//       if (response.data.success) {
//         localStorage.setItem('login', mobile)
//         localStorage.setItem('otpMethod', 'SMS')
//         setSuccess('OTP sent successfully to your mobile number!')
//         setTimeout(() => {
//           navigate('/verify-otp')
//         }, 1500)
//       } else {
//         setError('Failed to send OTP. Please try again.')
//       }
//     } catch (err) {
//       setError(err.response?.data?.message || 'Something went wrong. Try again.')
//     } finally {
//       setLoading(false)
//     }
//   }

//   const handleEmailLogin = async (e) => {
//     e.preventDefault()
//     setError('')
//     setSuccess('')

//     if (!validateEmail(email)) {
//       return
//     }

//     setLoading(true)
//     try {
//       const response = await axios.post(`${baseURL}/auth/request-otp`, {
//         login: email,
//         otpMethod: 'EMAIL'
//       })

//       if (response.data.success) {
//         localStorage.setItem('login', email)
//         localStorage.setItem('otpMethod', 'EMAIL')
//         setSuccess('OTP sent successfully to your email!')
//         setTimeout(() => {
//           navigate('/verify-otp')
//         }, 1500)
//       } else {
//         setError('Failed to send OTP. Please try again.')
//       }
//     } catch (err) {
//       setError(err.response?.data?.message || 'Something went wrong. Try again.')
//     } finally {
//       setLoading(false)
//     }
//   }

//   const handleTabChange = (tab) => {
//     setActiveTab(tab)
//     setError('')
//     setSuccess('')
//     setMobileError('')
//     setEmailError('')
//   }

//   if (imageLoading) {
//     return (
//       <div
//         className="min-vh-100 d-flex flex-row align-items-center justify-content-center"
//         style={{
//           backgroundColor: '#f0f0f0',
//         }}
//       >
//         <CSpinner color="primary" size="lg" />
//       </div>
//     )
//   }

//   return (
//     <div
//       className="min-vh-100 d-flex flex-row align-items-center"
//       style={{
//         backgroundImage: `url(${backgroundImage})`,
//         backgroundSize: '100% 100%', // This stretches the image to full width and height
//         backgroundPosition: 'center',
//         backgroundRepeat: 'no-repeat',
//         transition: 'background-image 0.5s ease-in-out',
//       }}
//     >
//       {/* Add a semi-transparent overlay for better text readability */}
//       <div style={{
//         position: 'absolute',
//         top: 0,
//         left: 0,
//         right: 0,
//         bottom: 0,
//         backgroundColor: 'rgba(0, 0, 0, 0.5)',
//         zIndex: 0
//       }} />
      
//       <CContainer fluid style={{ position: 'relative', zIndex: 1 }}>
//         <CRow className="justify-content-center align-items-center min-vh-100">
//           <CCol md={6} className="d-flex justify-content-center align-items-center">
//             <div className="text-center text-white">
//               <img
//                 src={logo}
//                 alt="Company Logo"
//                 style={{ maxWidth: '450px', marginTop: '50px' }}
//               />
//               <h1 className="display-4 fw-bold">Gandhi TVS</h1>
//               <p className="lead">Welcome to our Gandhi TVS</p>
//             </div>
//           </CCol>

//           <CCol md={4} className="me-5">
//             <CCardGroup>
//               <CCard className="p-4 shadow login-card" style={{ backgroundColor: 'rgba(255, 255, 255, 0.95)' }}>
//                 <CCardBody>
//                   <p className="text-center">Sign in to start your session Login</p>
                
//                   <CNav variant="tabs" className="mb-3">
//                     <CNavItem className="login-tab-item">
//                       <CNavLink
//                         active={activeTab === 1}
//                         onClick={() => handleTabChange(1)}
//                       >
//                         Mobile OTP
//                       </CNavLink>
//                     </CNavItem>
//                     <CNavItem className="login-tab-item">
//                       <CNavLink
//                         active={activeTab === 2}
//                         onClick={() => handleTabChange(2)}
//                       >
//                         Email OTP
//                       </CNavLink>
//                     </CNavItem>
//                   </CNav>

//                   {error && (
//                     <CAlert color="danger" className="mb-3">
//                       {error}
//                     </CAlert>
//                   )}
//                   {success && (
//                     <CAlert color="success" className="mb-3">
//                       {success}
//                     </CAlert>
//                   )}

//                   <CTabContent>
//                     {/* Mobile OTP Form */}
//                     <CTabPane visible={activeTab === 1}>
//                       <CForm onSubmit={handleMobileLogin}>
//                         <CInputGroup className="mb-3">
//                           <CInputGroupText>
//                             <CIcon icon={cilPhone} />
//                           </CInputGroupText>
//                           <CFormInput
//                             type="text"
//                             name="mobile"
//                             placeholder="Mobile Number"
//                             autoComplete="tel"
//                             maxLength="10"
//                             value={mobile}
//                             onChange={handleMobileChange}
//                             onBlur={() => validateMobile(mobile)}
//                             required={activeTab === 1}
//                           />
//                         </CInputGroup>
//                         {mobileError && (
//                           <div className="text-danger small mb-3">{mobileError}</div>
//                         )}
                        
//                         <CRow className="text-end mt-3">
//                           <CCol>
//                             <CButton
//                               className="px-4 login-button mb-2"
//                               type="submit"
//                               disabled={loading || !mobile || mobileError}
//                             >
//                               {loading ? (
//                                 <>
//                                   <CSpinner
//                                     component="span"
//                                     size="sm"
//                                     aria-hidden="true"
//                                   />
//                                   <span className="ms-2">Sending OTP...</span>
//                                 </>
//                               ) : (
//                                 'Send OTP'
//                               )}
//                             </CButton>
//                           </CCol>
//                         </CRow>
//                       </CForm>
//                     </CTabPane>

//                     {/* Email OTP Form */}
//                     <CTabPane visible={activeTab === 2}>
//                       <CForm onSubmit={handleEmailLogin}>
//                         <CInputGroup className="mb-3">
//                           <CInputGroupText>
//                             <CIcon icon={cilEnvelopeClosed} />
//                           </CInputGroupText>
//                           <CFormInput
//                             type="email"
//                             name="email"
//                             placeholder="Enter your email"
//                             value={email}
//                             onChange={handleEmailChange}
//                             onBlur={() => validateEmail(email)}
//                             required={activeTab === 2}
//                           />
//                         </CInputGroup>
//                         {emailError && (
//                           <div className="text-danger small mb-3">{emailError}</div>
//                         )}
                        
//                         <CRow className="text-end mt-3">
//                           <CCol>
//                             <CButton
//                               className="px-4 login-button"
//                               type="submit"
//                               disabled={loading || !email || emailError}
//                             >
//                               {loading ? (
//                                 <>
//                                   <CSpinner
//                                     component="span"
//                                     size="sm"
//                                     aria-hidden="true"
//                                   />
//                                   <span className="ms-2">Sending OTP...</span>
//                                 </>
//                               ) : (
//                                 'Send OTP'
//                               )}
//                             </CButton>
//                           </CCol>
//                         </CRow>
//                       </CForm>
//                     </CTabPane>
//                   </CTabContent>

//                   <hr />
//                   <CRow>
//                     <p className="footer-text">
//                       Design and Developed by{' '}
//                       <a href="https://softcrowdtechnologies.com/">
//                         <span className="sub-footer">
//                           Softcrowd Technologies
//                         </span>
//                       </a>
//                     </p>
//                   </CRow>
//                 </CCardBody>
//               </CCard>
//             </CCardGroup>
//           </CCol>
//         </CRow>
//       </CContainer>
//     </div>
//   )
// }

// export default Login