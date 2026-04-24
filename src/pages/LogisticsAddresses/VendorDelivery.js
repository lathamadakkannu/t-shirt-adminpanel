"use client";

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { API_URL } from '../../services/api';
import { GrEdit } from "react-icons/gr";

const VendorDelivery = () => {
  const [addressData, setAddressData] = useState(null);
  const [editableData, setEditableData] = useState({
    label: '',
    contactName: '',
    phone: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    postalCode: '',
    country: '',
  });
  const [isEditable, setIsEditable] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const fetchVendorAddress = async () => {
      try {
        const response = await axios.get(`${API_URL}/LogisticsAddresses/2`);
        const vendorAddress = response.data;
        if (vendorAddress) {
          setAddressData(vendorAddress);
          setEditableData({
            label: vendorAddress.label,
            contactName: vendorAddress.contactName,
            phone: vendorAddress.phone,
            addressLine1: vendorAddress.addressLine1,
            addressLine2: vendorAddress.addressLine2,
            city: vendorAddress.city,
            state: vendorAddress.state,
            postalCode: vendorAddress.postalCode,
            country: vendorAddress.country,
          });
        }
      } catch (error) {
        console.error('Error fetching vendor address:', error);
      }
    };

    fetchVendorAddress();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditableData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleEdit = () => setIsEditable(true);

  const handleCancel = () => {
    if (addressData) {
      setEditableData({
        label: addressData.label,
        contactName: addressData.contactName,
        phone: addressData.phone,
        addressLine1: addressData.addressLine1,
        addressLine2: addressData.addressLine2,
        city: addressData.city,
        state: addressData.state,
        postalCode: addressData.postalCode,
        country: addressData.country,
      });
    }
    setIsEditable(false);
    setErrors({});
  };

  const handleSave = async () => {
    const id = addressData?.id;
    if (!id) return;

    try {
      await axios.put(`${API_URL}/LogisticsAddresses/${id}`, {
        ...editableData,
        type: 'VendorDelivery',
        isDefault: addressData.isDefault,
      });
      alert('Vendor delivery address updated!');
      setIsEditable(false);
    } catch (error) {
      console.error('Error updating vendor address:', error);
    }
  };
  const fieldLabels = {
    label: 'Address',
    contactName: 'Contact Name',
    phone: 'Phone Number',
    addressLine1: 'Address Line 1',
    addressLine2: 'Address Line 2',
    city: 'City',
    state: 'State',
    postalCode: 'Postal Code',
    country: 'Country',
  };
  return (
    <div className="box-shadow p-15">

      <div className="d-flex">
        <h2>Vendor Delivery Address</h2>
        {!isEditable && (
          <button onClick={handleEdit} className="btn"><GrEdit /> Edit</button>
        )}
      </div>

      <div className="form-inputs">
  {Object.entries(editableData).map(([key, value]) => (
    <div className="input-box" key={key}>
      <label>{fieldLabels[key] || key}</label>
      <input
        name={key}
        value={value}
        onChange={handleChange}
        readOnly={!isEditable}
        className="input-field"
      />
      {errors[key] && <p className="error-text">{errors[key]}</p>}
    </div>
  ))}
</div>

      {isEditable && (
        <div className="form-btns-container">
        <div className='form-btns'>

          <button onClick={handleCancel} className="btn-cancel">Cancel</button>
          <button onClick={handleSave} className="btn">Save</button>
       </div>
        </div>
      )}
    </div>
  );
};

export default VendorDelivery;
