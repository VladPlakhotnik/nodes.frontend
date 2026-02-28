import { atom, useRecoilState } from 'recoil'

export const editorState = atom<string | null>({
  key: 'editorState',
  default: null,
})

export const useModalManager = () => {
  const [activeModal, setActiveModal] = useRecoilState(editorState)

  const openModal = (modalId: string) => {
    setActiveModal(modalId)
  }

  const closeModal = () => {
    setActiveModal(null)
  }

  const isModalOpen = (modalId: string) => {
    return activeModal === modalId
  }

  const handleModal = (modalId: string) => {
    if (isModalOpen(modalId)) {
      closeModal()
    } else {
      openModal(modalId)
    }
  }

  return {
    openModal,
    closeModal,
    isModalOpen,
    activeModal,
    handleModal,
  }
}
