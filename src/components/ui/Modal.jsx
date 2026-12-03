import { useEffect } from 'react'
import styled, { keyframes } from 'styled-components'
import { X } from 'lucide-react'

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(10px) scale(0.99); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`

const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1055;
  background-color: var(--overlay-oscuro-foto, rgba(21, 35, 52, 0.78));
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  overflow-y: auto;

  @media (max-width: 575.98px) {
    padding: 0.5rem;
    align-items: flex-start;
  }
`

const MAX_WIDTHS = {
    sm: '480px',
    md: '640px',
    lg: '860px',
    xl: '1060px',
}

const DialogCard = styled.div`
  width: 100%;
  max-width: ${(props) => MAX_WIDTHS[props.$size] || MAX_WIDTHS.lg};
  background-color: var(--bg-blanco, #ffffff);
  border-radius: var(--radius-lg, 1rem);
  box-shadow: 0 24px 48px rgba(0, 0, 0, 0.35);
  overflow: hidden;
  animation: ${fadeIn} 0.22s ease-out;
  margin: auto;
`

const ModalHeader = styled.div`
  background: linear-gradient(
    135deg,
    var(--bg-profundo, #152334) 0%,
    var(--bg-dominante, #003b71) 100%
  );
  color: var(--text-sobre-azul-titulo, #ffffff);
  padding: 1.4rem 1.75rem;
  border-bottom: 3px solid var(--academia-acento, #0284c7);
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;

  @media (max-width: 575.98px) {
    padding: 1.15rem;
  }
`

const CloseButton = styled.button`
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.25);
  color: #ffffff;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: var(--transition-base, all 0.2s ease);
  flex-shrink: 0;

  &:hover {
    background: #ffffff;
    color: var(--bg-dominante, #003b71);
  }
`

const ModalBody = styled.div`
  padding: ${(props) => (props.$noPadding ? '0' : '1.75rem')};
  background-color: var(--bg-blanco, #ffffff);

  @media (max-width: 575.98px) {
    padding: ${(props) => (props.$noPadding ? '0' : '1.15rem')};
  }
`

const ModalFooter = styled.div`
  background-color: #f8fafc;
  border-top: 1px solid var(--borde-sobre-claro, #cbd5e1);
  padding: 1rem 1.75rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.75rem;

  @media (max-width: 575.98px) {
    padding: 0.9rem 1.15rem;
  }
`

export default function Modal({
    isOpen,
    onClose,
    title,
    subtitle,
    badge,
    headerExtra,
    footer,
    size = 'lg',
    noPadding = false,
    ariaId = 'jbp-modal-title',
    children,
}) {
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape' && isOpen) onClose()
        }

        if (isOpen) {
            document.body.style.overflow = 'hidden'
            window.addEventListener('keydown', handleKeyDown)
        }

        return () => {
            document.body.style.overflow = 'unset'
            window.removeEventListener('keydown', handleKeyDown)
        }
    }, [isOpen, onClose])

    if (!isOpen) return null

    return (
        <Backdrop
            role="dialog"
            aria-modal="true"
            aria-labelledby={ariaId}
            onClick={onClose}
        >
            <DialogCard $size={size} onClick={(e) => e.stopPropagation()}>
                {(title || badge) && (
                    <ModalHeader>
                        <div>
                            {badge && <div className="mb-2">{badge}</div>}
                            {title && (
                                <h2
                                    id={ariaId}
                                    className="h3 mb-1"
                                    style={{ color: 'var(--text-sobre-azul-titulo)' }}
                                >
                                    {title}
                                </h2>
                            )}
                            {subtitle && (
                                <p
                                    className="mb-0"
                                    style={{
                                        color: 'var(--text-sobre-azul-cuerpo)',
                                        fontSize: 'var(--fs-sm)',
                                    }}
                                >
                                    {subtitle}
                                </p>
                            )}
                            {headerExtra && <div className="mt-3">{headerExtra}</div>}
                        </div>

                        <CloseButton
                            type="button"
                            aria-label="Cerrar ventana"
                            onClick={onClose}
                        >
                            <X size={20} />
                        </CloseButton>
                    </ModalHeader>
                )}

                <ModalBody $noPadding={noPadding}>{children}</ModalBody>

                {footer && <ModalFooter>{footer}</ModalFooter>}
            </DialogCard>
        </Backdrop>
    )
}