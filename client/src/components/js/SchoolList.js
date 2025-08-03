import React, { useState } from 'react';
import axios from 'axios';
import './SchoolList.css';
import SearchModal from './SearchModal';

const NEIS_API_URL = 'https://open.neis.go.kr/hub/schoolInfo';
const API_KEY = '8b52c382fe364e15ba5d418c8680cce6';

const SchoolList = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('B10');
  const [selectedType, setSelectedType] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSchool, setSelectedSchool] = useState(null);

  const REGION_CODES = {
    'B10': '서울특별시',
    'C10': '부산광역시',
    'D10': '대구광역시',
    'E10': '인천광역시',
    'F10': '광주광역시',
    'G10': '대전광역시',
    'H10': '울산광역시',
    'I10': '세종특별자치시',
    'J10': '경기도',
    'K10': '강원도',
    'M10': '충청북도',
    'N10': '충청남도',
    'P10': '전라북도',
    'Q10': '전라남도',
    'R10': '경상북도',
    'S10': '경상남도',
    'T10': '제주특별자치도'
  };

  const SCHOOL_TYPES = ['초등학교', '중학교', '고등학교', '특수학교'];

  const searchSchools = async () => {
    try {
      let queryParams = new URLSearchParams({
        KEY: API_KEY,
        Type: 'json',
        pIndex: 1,
        pSize: 100
      });

      if (searchTerm) {
        queryParams.append('SCHUL_NM', searchTerm);
      }

      if (selectedRegion) {
        queryParams.append('ATPT_OFCDC_SC_CODE', selectedRegion);
      }

      if (selectedType) {
        queryParams.append('SCHUL_KND_SC_NM', selectedType);
      }

      const response = await axios.get(`${NEIS_API_URL}?${queryParams}`);
      
      if (!response.data.RESULT && response.data.schoolInfo) {
        const [, schoolList] = response.data.schoolInfo;
        return schoolList.row;
      }
      return [];
    } catch (err) {
      console.error('Error fetching schools:', err);
      return [];
    }
  };

  return (
    <div className="school-list">
      <button 
        onClick={() => setIsModalOpen(true)}
        className="open-search-button"
      >
        학교 검색
      </button>

      {selectedSchool && (
        <div className="selected-school-box">
          <h3>선택된 학교 정보</h3>
          <div className="school-info">
            <p><strong>학교명:</strong> {selectedSchool.SCHUL_NM}</p>
            <p><strong>주소:</strong> {selectedSchool.ORG_RDNMA}</p>
            <p><strong>유형:</strong> {selectedSchool.SCHUL_KND_SC_NM}</p>
            <p><strong>교육청:</strong> {selectedSchool.ATPT_OFCDC_SC_NM}</p>
          </div>
        </div>
      )}

      <SearchModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedRegion={selectedRegion}
        setSelectedRegion={setSelectedRegion}
        selectedType={selectedType}
        setSelectedType={setSelectedType}
        searchSchools={searchSchools}
        setSelectedSchool={setSelectedSchool}
        REGION_CODES={REGION_CODES}
        SCHOOL_TYPES={SCHOOL_TYPES}
      />
    </div>
  );
};

export default SchoolList;
