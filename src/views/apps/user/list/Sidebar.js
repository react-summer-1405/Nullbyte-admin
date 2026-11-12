
import { useState } from 'react'
import Sidebar from '@components/sidebar'
import { useForm, Controller } from 'react-hook-form'
import { Button, Label, Form, Input, FormFeedback } from 'reactstrap'
import { addUser } from '../store'
import { useDispatch } from 'react-redux'
import toast from 'react-hot-toast'

const defaultValues = {
  firstName: '',
  lastName: '',
  gmail: '',
  password: '',
  phoneNumber: '',
  isStudent: false,
  isTeacher: false
}

const SidebarNewUsers = ({ open, toggleSidebar }) => {
  const dispatch = useDispatch()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    control,
    reset,
    handleSubmit,
    formState: { errors }
  } = useForm({ defaultValues })

  const onSubmit = async data => {
    setIsSubmitting(true)

    try {
      await dispatch(addUser(data)).unwrap()

      toast.success('User created successfully!')
      reset()
      toggleSidebar()
    } catch (error) {
      console.error('Create user failed:', error)
      toast.error('Failed to create user')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleSidebarClosed = () => {
    reset()
  }

  return (
    <Sidebar
      size='lg'
      open={open}
      title='New User'
      headerClassName='mb-1'
      contentClassName='pt-0'
      toggleSidebar={toggleSidebar}
      onClosed={handleSidebarClosed}
    >
      <Form onSubmit={handleSubmit(onSubmit)}>

        <div className='mb-1'>
          <Label className='form-label' for='firstName'>
            First Name <span className='text-danger'>*</span>
          </Label>
          <Controller
            name='firstName'
            control={control}
            rules={{ required: 'First name is required' }}
            render={({ field }) => (
              <Input
                id='firstName'
                placeholder='John'
                invalid={!!errors.firstName}
                {...field}
              />
            )}
          />
          {errors.firstName && (
            <FormFeedback className='d-block'>
              {errors.firstName.message}
            </FormFeedback>
          )}
        </div>

        <div className='mb-1'>
          <Label className='form-label' for='lastName'>
            Last Name <span className='text-danger'>*</span>
          </Label>
          <Controller
            name='lastName'
            control={control}
            rules={{ required: 'Last name is required' }}
            render={({ field }) => (
              <Input
                id='lastName'
                placeholder='Doe'
                invalid={!!errors.lastName}
                {...field}
              />
            )}
          />
          {errors.lastName && (
            <FormFeedback className='d-block'>
              {errors.lastName.message}
            </FormFeedback>
          )}
        </div>

        <div className='mb-1'>
          <Label className='form-label' for='gmail'>
            Email <span className='text-danger'>*</span>
          </Label>
          <Controller
            name='gmail'
            control={control}
            rules={{
              required: 'Email is required',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Invalid email address'
              }
            }}
            render={({ field }) => (
              <Input
                type='email'
                id='gmail'
                placeholder='john.doe@example.com'
                invalid={!!errors.gmail}
                {...field}
              />
            )}
          />
          {errors.gmail && (
            <FormFeedback className='d-block'>
              {errors.gmail.message}
            </FormFeedback>
          )}
        </div>

        <div className='mb-1'>
          <Label className='form-label' for='password'>
            Password <span className='text-danger'>*</span>
          </Label>
          <Controller
            name='password'
            control={control}
            rules={{
              required: 'Password is required',
              minLength: {
                value: 8,
                message: 'Password must be at least 8 characters'
              }
            }}
            render={({ field }) => (
              <Input
                type='password'
                id='password'
                placeholder='Enter password'
                invalid={!!errors.password}
                autoComplete='new-password'
                {...field}
              />
            )}
          />
          {errors.password && (
            <FormFeedback className='d-block'>
              {errors.password.message}
            </FormFeedback>
          )}
        </div>

        <div className='mb-1'>
          <Label className='form-label' for='phoneNumber'>
            Phone Number <span className='text-danger'>*</span>
          </Label>
          <Controller
            name='phoneNumber'
            control={control}
            rules={{ required: 'Phone number is required' }}
            render={({ field }) => (
              <Input
                type='tel'
                id='phoneNumber'
                placeholder='09123456789'
                invalid={!!errors.phoneNumber}
                {...field}
              />
            )}
          />
          {errors.phoneNumber && (
            <FormFeedback className='d-block'>
              {errors.phoneNumber.message}
            </FormFeedback>
          )}
        </div>

        <div className='mb-1'>
          <Controller
            name='isStudent'
            control={control}
            render={({ field }) => (
              <div className='form-check'>
                <Input
                  type='checkbox'
                  id='isStudent'
                  checked={field.value}
                  onChange={e => field.onChange(e.target.checked)}
                />
                <Label className='form-check-label' for='isStudent'>
                  Student
                </Label>
              </div>
            )}
          />
        </div>

        <div className='mb-2'>
          <Controller
            name='isTeacher'
            control={control}
            render={({ field }) => (
              <div className='form-check'>
                <Input
                  type='checkbox'
                  id='isTeacher'
                  checked={field.value}
                  onChange={e => field.onChange(e.target.checked)}
                />
                <Label className='form-check-label' for='isTeacher'>
                  Teacher
                </Label>
              </div>
            )}
          />
        </div>

        <Button
          type='submit'
          className='me-1'
          color='primary'
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Creating...' : 'Submit'}
        </Button>

        <Button
          type='button'
          color='secondary'
          outline
          disabled={isSubmitting}
          onClick={toggleSidebar}
        >
          Cancel
        </Button>
      </Form>
    </Sidebar>
  )
}

export default SidebarNewUsers
