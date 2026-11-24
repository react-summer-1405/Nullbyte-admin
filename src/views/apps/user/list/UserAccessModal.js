
import { useEffect, useState } from 'react'
import {
  Modal,
  ModalHeader,
  ModalBody,
  Label,
  Input,
  Button,
  Spinner,
  Alert
} from 'reactstrap'
import toast from 'react-hot-toast'

import apiClient from "../../../../services/apiClient";

const roleOptions = [
  { id: 1, name: 'admin', label: 'مدیر' },
  { id: 2, name: 'teacher', label: 'مدرس' },
  { id: 3, name: 'student', label: 'دانشجو' },
  { id: 10, name: 'superadmin', label: 'مدیر ارشد' }
]

const UserAccessModal = ({ user, onClose, onUpdated }) => {
  const [selectedRole, setSelectedRole] = useState(3)
  const [enabled, setEnabled] = useState(false)
  const [currentRoles, setCurrentRoles] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!user) return

    let cancelled = false

    const fetchUser = async () => {
      setLoading(true)
      setError('')
      setSelectedRole(3)

      try {
        const response = await apiClient.get(
          `/User/UserDetails/${user.id}`
        )

        const userData = response.data?.data ?? response.data

        const roles = (userData.roles ?? []).map(role =>
          String(role?.roleName ?? role).toLowerCase()
        )

        if (!cancelled) {
          setCurrentRoles(roles)
          setEnabled(roles.includes('student'))
        }
      } catch (err) {
        if (!cancelled) {
          setError('دریافت دسترسی‌های کاربر ناموفق بود.')
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    fetchUser()

    return () => {
      cancelled = true
    }
  }, [user?.id])

  const handleRoleChange = event => {
    const roleId = Number(event.target.value)
    const role = roleOptions.find(item => item.id === roleId)

    setSelectedRole(roleId)
    setEnabled(currentRoles.includes(role?.name))
  }

  
const handleSave = async () => {
  const role = roleOptions.find(item => item.id === selectedRole)

  if (!role || !user || saving) return

  const alreadyEnabled = currentRoles.includes(role.name)

  if (alreadyEnabled === enabled) {
    toast('تغییری در دسترسی ایجاد نشده است.')
    return
  }

  setSaving(true)
  setError('')

  try {
    console.log('USER ID:', user.id)
    console.log('ROLE ID:', selectedRole)
    console.log('ENABLE:', enabled)
    console.log('ROLES BEFORE:', currentRoles)

    const response = await apiClient.post(
      '/User/AddUserAccess',
      {
        roleId: Number(selectedRole),
        userId: Number(user.id)
      },
      {
        params: {
  Enable: String(enabled)
}
      }
    )

    console.log('UPDATE RESPONSE:', response.data)

    if (response.data?.success === false) {
      throw new Error(
        response.data.message || 'تغییر نقش انجام نشد'
      )
    }

    const detailsResponse = await apiClient.get(
      `/User/UserDetails/${user.id}`
    )

    const userData =
      detailsResponse.data?.data ?? detailsResponse.data

    const updatedRoles = (userData.roles ?? []).map(item =>
      String(item?.roleName ?? item).trim().toLowerCase()
    )

    console.log('ROLES AFTER:', updatedRoles)

    const roleChanged =
      updatedRoles.includes(role.name) === enabled

    if (!roleChanged) {
      throw new Error(
        'درخواست ارسال شد، اما نقش کاربر در سرور تغییر نکرد.'
      )
    }

    setCurrentRoles(updatedRoles)

    toast.success('دسترسی کاربر با موفقیت تغییر کرد.')

    if (onUpdated) await onUpdated()

    onClose()
  } catch (err) {
    const message =
      err.response?.data?.message ||
      err.message ||
      'خطا در تغییر دسترسی کاربر'

    console.error('ACCESS UPDATE ERROR:', err)

    setError(message)
    toast.error(message)
  } finally {
    setSaving(false)
  }
}


  return (
    <Modal
      isOpen={Boolean(user)}
      toggle={onClose}
      centered
      dir='rtl'
    >
      <ModalHeader>
  <div className="d-flex align-items-center justify-content-between w-100">
    <span>دسترسی</span>
    <span
      onClick={onClose}
      className="cursor-pointer"
      style={{ fontSize: "22px", lineHeight: 1 }}
    >
      &times;
    </span>
  </div>
</ModalHeader>

      <ModalBody>
        <div className='mb-2'>
          <Label className='form-label'>
            نقش
          </Label>

          <Input
            type='select'
            value={selectedRole}
            onChange={handleRoleChange}
           disabled={loading || saving}
          >
            {roleOptions.map(role => (
              <option key={role.id} value={role.id}>
                {role.label}
              </option>
            ))}
          </Input>
        </div>

        {loading ? (
          <div className='text-center py-2'>
            <Spinner color='primary' size='sm' />
            <span className='ms-1'>
              در حال دریافت دسترسی‌ها...
            </span>
          </div>
        ) : (
          <div className='d-flex align-items-center justify-content-between mb-2'>
            <Label
              for='access-switch'
              className='mb-0'
            >
              گرفتن دسترسی / افزودن دسترسی
            </Label>

            <div className='form-switch'>
              <Input
                id='access-switch'
                type='switch'
                checked={enabled}
                onChange={event =>
                  setEnabled(event.target.checked)
                }
                disabled={saving || Boolean(error)}
              />
            </div>
          </div>
        )}

        {error && (
          <Alert color='danger'>{error}</Alert>
        )}

        <Button
          color='primary'
          onClick={handleSave}
      disabled={loading || saving}
        >
          {saving ? 'در حال ذخیره...' : 'ذخیره تغییرات'}
        </Button>
      </ModalBody>
    </Modal>
  )
}

export default UserAccessModal
