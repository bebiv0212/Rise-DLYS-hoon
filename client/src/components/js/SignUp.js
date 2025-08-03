import React, { useState, useEffect } from 'react';
import '../css/SignUp.css';
import SearchModal from './SearchModal';

const SignUp = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    grade: '',
    password: '',
    confirmPassword: ''
  });
  const [selectedSchool, setSelectedSchool] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [errors, setErrors] = useState({});
  const [gradeOptions, setGradeOptions] = useState([]);

  useEffect(() => {
    if (selectedSchool) {
      if (selectedSchool.SCHUL_NM.includes('초등학교')) {
        setGradeOptions(['1~2학년', '3~4학년', '5~6학년']);
      } else if (selectedSchool.SCHUL_NM.includes('중학교')) {
        setGradeOptions(['1학년', '2학년', '3학년']);
      } else if (selectedSchool.SCHUL_NM.includes('고등학교')) {
        setGradeOptions(['1학년', '2학년', '3학년']);
      } else {
        setGradeOptions(['1학년', '2학년', '3학년']);
      }
      setFormData(prev => ({
        ...prev,
        grade: ''
      }));
    }
  }, [selectedSchool]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = '이름을 입력해주세요';
    }

    if (!formData.email.trim()) {
      newErrors.email = '이메일을 입력해주세요';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = '유효한 이메일 주소를 입력해주세요';
    }

    if (!selectedSchool) {
      newErrors.school = '학교를 선택해주세요';
    }

    if (!formData.grade) {
      newErrors.grade = '학년을 선택해주세요';
    }

    if (!formData.password) {
      newErrors.password = '비밀번호를 입력해주세요';
    } else if (formData.password.length < 6) {
      newErrors.password = '비밀번호는 최소 6자 이상이어야 합니다';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = '비밀번호 확인을 입력해주세요';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = '비밀번호가 일치하지 않습니다';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      console.log('Form submitted:', {
        ...formData,
        school: selectedSchool
      });
    }
  };

  return (
    <div className="signup-container">
      <h2>회원가입</h2>
      <form onSubmit={handleSubmit} className="signup-form">
        <div className="form-group">
          <label htmlFor="name">이름</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="이름을 입력하세요"
          />
          {errors.name && <span className="error-message">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="email">이메일</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="이메일을 입력하세요"
          />
          {errors.email && <span className="error-message">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label>학교</label>
          <div className="school-select">
            <input
              type="text"
              readOnly
              value={selectedSchool ? selectedSchool.SCHUL_NM : ''}
              placeholder="학교를 선택하세요"
              onClick={() => setIsModalOpen(true)}
            />
            <button 
              type="button" 
              className="school-search-button"
              onClick={() => setIsModalOpen(true)}
            >
              학교 검색
            </button>
          </div>
          {errors.school && <span className="error-message">{errors.school}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="grade">학년</label>
          <select
            id="grade"
            name="grade"
            value={formData.grade}
            onChange={handleChange}
          >
            <option value="">학년을 선택하세요</option>
            {gradeOptions.map(grade => (
              <option key={grade} value={grade}>{grade}</option>
            ))}
          </select>
          {errors.grade && <span className="error-message">{errors.grade}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="password">비밀번호</label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="비밀번호를 입력하세요"
          />
          {errors.password && <span className="error-message">{errors.password}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="confirmPassword">비밀번호 확인</label>
          <input
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="비밀번호를 다시 입력하세요"
          />
          {errors.confirmPassword && (
            <span className="error-message">{errors.confirmPassword}</span>
          )}
        </div>

        <button type="submit" className="submit-button">
          가입하기
        </button>
      </form>

      <SearchModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        setSelectedSchool={setSelectedSchool}
      />
    </div>
  );
};

export default SignUp;
