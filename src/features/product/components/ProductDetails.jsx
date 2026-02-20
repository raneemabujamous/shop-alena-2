import { useEffect, useMemo, useRef, useState } from 'react';
import { useProduct } from '../hooks/useProduct';
import { useI18n } from '../../../shared/i18n/I18nProvider';
import whiteDressCloseup from '../../../assets/images/Products/white-dress-closeup.png';

function IconBleach() {
  return (
    <svg width={20} height={20} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      {/* Triangle (outline) */}
      <path
        d="M10 3.2L3.6 16.2H16.4L10 3.2Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* X (extends beyond triangle like Figma) */}
      <path
        d="M2.8 4.6L17.2 19M17.2 4.6L2.8 19"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
function IconIron() {
  return (
    <svg width={20} height={20} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      {/* top short line */}
      <path
        d="M6.5 5.2H14.2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* body + inner line */}
      <path
        d="M14.2 5.2V14.6H5.4
           C4.6 14.6 4.0 14.0 4.0 13.2V12.1
           C4.0 10.0 5.7 8.4 7.8 8.4H14.2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AccordionHeader({ children, isOpen, onToggle, hideBorder = false }) {
  return (
    <div
      className="d-flex align-items-center justify-content-between mb-3"
      style={{ cursor: 'pointer', borderBottom: hideBorder ? 'none' : '1px solid #000', paddingBottom: 8 }}
      onClick={onToggle}
    >
      <h3
        className="h5 mb-0"
        style={{
          fontFamily: 'Satoshi Variable, sans-serif',
          fontWeight: 400,
          fontStyle: 'normal',
          fontSize: 16,
          lineHeight: '100%',
          letterSpacing: '0%',
          verticalAlign: 'middle',
          width: '100%',
        }}
      >
        {children}
      </h3>

      <svg width={20} height={20} viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
        {isOpen ? (
          <path d="M6 12h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        ) : (
          <path
            d="M12 6v12M6 12h12"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </svg>
    </div>
  );
}

function SegmentedSlider({ options, value, onChange }) {
  const wrapRef = useRef(null);
  const labelsRef = useRef(null);
  const [trackW, setTrackW] = useState(0);

  const activeIndex = Math.max(0, options.findIndex((o) => o.value === value));
  const count = options.length;

  const THUMB_W = 36;
  const THUMB_H = 16;
  const DOT = 10;
  const HIT = 28;
  const PAD = THUMB_W / 2;

  useEffect(() => {
    if (!wrapRef.current) return;
    const el = wrapRef.current;

    const update = () => setTrackW(el.getBoundingClientRect().width);

    const ro = new ResizeObserver(update);
    ro.observe(el);
    update();

    return () => ro.disconnect();
  }, []);

  const usableW = Math.max(0, trackW - PAD * 2);
  const stepPx = count <= 1 ? 0 : usableW / (count - 1);

  const xAt = (idx) => PAD + idx * stepPx;

  const activeX = xAt(activeIndex);

  useEffect(() => {
    if (!labelsRef.current || !wrapRef.current) return;
    labelsRef.current.style.width = `${wrapRef.current.getBoundingClientRect().width}px`;
  }, [trackW]);

  return (
    <div style={{ width: '100%' }}>
      <div
        ref={wrapRef}
        className="position-relative"
        style={{
          height: 28,
          marginBottom: 10,
          marginLeft: 25,
          userSelect: 'none',
        }}
      >
        <div
          className="position-absolute"
          style={{
            top: '50%',
            left: PAD,
            right: PAD,
            height: 2,
            background: '#e6e6e6',
            transform: 'translateY(-50%)',
            borderRadius: 999,
            zIndex: 1,
          }}
        />

        <div
          className="position-absolute"
          style={{
            top: '50%',
            left: activeX,
            transform: 'translate(-50%, -50%)',
            width: THUMB_W,
            height: THUMB_H,
            borderRadius: 999,
            background: '#6EE28A',
            zIndex: 2,
            transition: 'left 0.22s ease',
          }}
        />

        {options.map((opt, idx) => {
          const x = xAt(idx);
          const isActive = idx === activeIndex;

          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChange(opt.value)}
              aria-label={opt.label}
              className="position-absolute border-0 p-0"
              style={{
                top: '50%',
                left: x,
                transform: 'translate(-50%, -50%)',
                background: 'transparent',
                cursor: 'pointer',
                zIndex: 3,
                width: HIT,
                height: HIT,
              }}
            >
              <span
                style={{
                  display: 'block',
                  width: DOT,
                  height: DOT,
                  borderRadius: '50%',
                  background: isActive ? '#6EE28A' : '#d9d9d9',
                  margin: '0 auto',
                }}
              />
            </button>
          );
        })}
      </div>

      <div
        ref={labelsRef}
        className="position-relative"
        style={{
          height: 'auto',
          minHeight: 50,
          marginTop: 10,
          marginLeft: 25,
          borderBottom: '1px solid #e6e6e6',
          paddingBottom: 10,
          overflow: 'visible',
        }}
      >
        {options.map((opt, idx) => {
          const x = xAt(idx);
          const isFirst = idx === 0;
          const isLast = idx === count - 1;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChange(opt.value)}
              className="btn p-0 border-0 position-absolute"
              style={{
                background: 'transparent',
                fontSize: 11,
                fontWeight: opt.value === value ? 700 : 400,
                color: '#222',
                lineHeight: 1.3,
                textAlign: 'center',
                left: isFirst ? 0 : isLast ? undefined : x,
                right: isLast ? 0 : undefined,
                transform: isFirst ? 'translateX(0)' : isLast ? 'translateX(0)' : 'translateX(-50%)',
                top: 0,
                wordWrap: 'break-word',
                overflowWrap: 'break-word',
                whiteSpace: 'normal',
                width: 'auto',
                minWidth: '60px',
                maxWidth: '150px',
                padding: '0 4px',
              }}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function CenterToggle({ leftLabel, rightLabel, checked, onChange }) {
  const KNOB = 24;
  const H = 30;
  const W = 64;
  const PAD = 3;

  const knobFromStart = checked ? W - PAD - KNOB : PAD;

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr auto 1fr',
        alignItems: 'center',
        gap: 12,
        width: '100%',
        overflow: 'hidden',
      }}
    >
      <button
        type="button"
        onClick={() => onChange(false)}
        className="btn p-0 border-0"
        style={{
          background: 'transparent',
          justifySelf: 'start',
          fontSize: 14,
          fontWeight: checked ? 400 : 700,
          color: checked ? '#9b9b9b' : '#111',
          whiteSpace: 'nowrap',
        }}
      >
        {leftLabel}
      </button>

      <button
        type="button"
        onClick={() => onChange(!checked)}
        aria-label="toggle"
        className="btn p-0 border-0"
        style={{
          width: W,
          height: H,
          borderRadius: 999,
          position: 'relative',
          background: '#E9A19A',
        }}
      >
        <span
          style={{
            position: 'absolute',
            top: PAD,
            left: knobFromStart,
            width: KNOB,
            height: KNOB,
            borderRadius: '50%',
            background: '#fff',
            boxShadow: '0 2px 6px rgba(0,0,0,0.12)',
            transition: 'left 0.22s ease',
          }}
        />
      </button>

      <button
        type="button"
        onClick={() => onChange(true)}
        className="btn p-0 border-0"
        style={{
          background: 'transparent',
          justifySelf: 'end',
          fontSize: 14,
          fontWeight: checked ? 700 : 400,
          color: checked ? '#111' : '#9b9b9b',
          whiteSpace: 'nowrap',
        }}
      >
        {rightLabel}
      </button>
    </div>
  );
}

export function ProductDetails() {
  const { product } = useProduct();
  const { t } = useI18n();

  const [stretch, setStretch] = useState('no');
  const [lining, setLining] = useState('lined');
  const [isRestOfWorld, setIsRestOfWorld] = useState(false);

  const [isMaterialDetailsOpen, setIsMaterialDetailsOpen] = useState(true);
  const [isCleaningInstructionsOpen, setIsCleaningInstructionsOpen] = useState(true);
  const [isFreeReplacementOpen, setIsFreeReplacementOpen] = useState(true);
  const [isDescriptionOpen, setIsDescriptionOpen] = useState(true);
  const [isBuyTheLookOpen, setIsBuyTheLookOpen] = useState(true);

  const description = useMemo(() => {
    const d = product?.details?.description;
    if (!d) return '';
    if (typeof d === 'object') return d.en || '';
    return d;
  }, [product]);

  const stretchOptions = useMemo(
    () => [
      { label: t('product.noStretch'), value: 'no' },
      { label: t('product.mediumStretch'), value: 'med' },
      { label: t('product.highStretch'), value: 'high' },
    ],
    [t]
  );

  const liningOptions = useMemo(
    () => [
      { label: t('product.noLining'), value: 'no' },
      { label: t('product.lined'), value: 'lined' },
    ],
    [t]
  );

  return (
    <div className="d-flex flex-column flex-md-row mt-5 px-4 px-md-0" style={{ gap: '16px', marginTop: 5 }}>
      <div style={{ flex: '1 1 0', minWidth: 0, maxWidth: '400px', wordWrap: 'break-word', overflowWrap: 'break-word', paddingRight: '8px', marginTop: 20 }} className="w-100">
        <div style={{ paddingBottom: 8, marginBottom: 8, width: '100%' }}>
          <AccordionHeader
            isOpen={isMaterialDetailsOpen}
            onToggle={() => setIsMaterialDetailsOpen(!isMaterialDetailsOpen)}
          >
            {t('product.materialDetails')}
          </AccordionHeader>

        {isMaterialDetailsOpen && (
          <>
            <div className="mb-2">
              <div className="mb-1 fw-semibold" style={{ fontSize: 14 }}>
                {t('product.stretch')}
              </div>
              <SegmentedSlider options={stretchOptions} value={stretch} onChange={setStretch} />
            </div>

            <div className="mb-2">
              <div className="mb-1 fw-semibold" style={{ fontSize: 14 }}>
                {t('product.lining')}
              </div>
              <SegmentedSlider options={liningOptions} value={lining} onChange={setLining} />
            </div>

            <div>
              <div
                className="mb-3"
                style={{
                  fontFamily: 'Satoshi Variable, sans-serif',
                  fontWeight: 400,
                  fontStyle: 'normal',
                  fontSize: 16,
                  lineHeight: '100%',
                  letterSpacing: '0%',
                }}
              >
                {t('product.fabricDetail')}
              </div>

              <div className="mb-3 fw-semibold" style={{ fontSize: 16 }}>
                {t('product.crepe')}
              </div>

              <div
                style={{
                  width: '100%',
                  borderRadius: 8,
                  background: '#f5f5f5',
                  border: '1px solid #e6e6e6',
                  overflow: 'hidden',
                }}
              >
                <img
                  src={whiteDressCloseup}
                  alt={t('product.fabricTexture')}
                  style={{ width: '100%', height: '140px', objectFit: 'none', display: 'block' }}
                />
              </div>
            </div>
          </>
        )}
        </div>
      </div>

      <div style={{ flex: '1 1 0', minWidth: 0, maxWidth: '400px', wordWrap: 'break-word', overflowWrap: 'break-word', paddingLeft: '8px', paddingRight: '8px', marginTop: 20 }} className="w-100">
        <div style={{ paddingBottom: 8, marginBottom: 8, width: '100%' }}>
          <AccordionHeader
            isOpen={isCleaningInstructionsOpen}
            onToggle={() => setIsCleaningInstructionsOpen(!isCleaningInstructionsOpen)}
          >
            {t('product.cleaningInstructions')}
          </AccordionHeader>

          {isCleaningInstructionsOpen && (
            <div className="d-flex flex-column gap-2 mb-2">
              <div className="d-flex align-items-center gap-2" style={{ borderBottom: '1px solid #e6e6e6', paddingBottom: 6 }}>
                <IconBleach />
                <span style={{ fontSize: 14 }}>{t('product.doNotUseBleach')}</span>
              </div>
              <div className="d-flex align-items-center gap-2" style={{ borderBottom: '1px solid #e6e6e6', paddingBottom: 6 }}>
                <IconIron />
                <span style={{ fontSize: 14 }}>{t('product.ironLowTemperature')}</span>
              </div>
            </div>
          )}

          <div style={{ paddingTop: 8, marginTop: 8 }}>
            <AccordionHeader
              isOpen={isFreeReplacementOpen}
              onToggle={() => setIsFreeReplacementOpen(!isFreeReplacementOpen)}
            >
              {t('product.freeReplacementAndReturn')}
            </AccordionHeader>

            {isFreeReplacementOpen && (
              <>
                <div className="mb-2" style={{ borderBottom: '1px solid #e6e6e6', paddingBottom: 6, overflow: 'hidden', width: '100%' }}>
                  <CenterToggle
                    leftLabel={t('product.saudiArabia')}
                    rightLabel={t('product.restOfTheWorld')}
                    checked={isRestOfWorld}
                    onChange={setIsRestOfWorld}
                  />
                </div>

                <ul className="list-unstyled mb-2" style={{ fontSize: 14, lineHeight: 1.8 }}>
                  <li className="mb-1">• {t('product.returnPolicy1')}</li>
                  <li className="mb-1">• {t('product.returnPolicy2')}</li>
                  <li className="mb-1" style={{ borderBottom: '1px solid #e6e6e6', paddingBottom: 6 }}>• {t('product.returnPolicy3')}</li>
                </ul>

                <div className="mb-2">
                  <div className="fw-semibold mb-3" style={{ fontSize: 14 }}>
                    {t('product.deliveryTimes')}:
                  </div>

                  <div style={{ border: '1px solid #e6e6e6', borderRadius: 8, overflow: 'hidden', background: '#fff' }}>
                    {[
                      { city: t('product.riyadh'), time: t('product.deliveryRiyadh') },
                      { city: t('product.dammam'), time: t('product.deliveryDammam') },
                      { city: t('product.jeddah'), time: t('product.deliveryJeddah') },
                      { city: t('product.otherCities'), time: t('product.deliveryOtherCities') },
                    ].map((row, idx) => (
                      <div
                        key={idx}
                        className="d-flex flex-row justify-content-between align-items-center gap-1"
                        style={{
                          padding: '12px 14px',
                          borderTop: idx === 0 ? 'none' : '1px solid #e6e6e6',
                          fontSize: 14,
                        }}
                      >
                        <span style={{ fontWeight: 600 }}>{row.city}</span>
                        <span style={{ color: '#333' }}>{row.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <div style={{ flex: '1 1 0', minWidth: 0, maxWidth: '400px', wordWrap: 'break-word', overflowWrap: 'break-word', paddingLeft: '8px', marginTop: 20 }} className="w-100">
        <div style={{ paddingBottom: 8, marginBottom: 8, width: '100%' }}>
          <AccordionHeader isOpen={isDescriptionOpen} onToggle={() => setIsDescriptionOpen(!isDescriptionOpen)}>
            {t('product.description')}
          </AccordionHeader>

          {isDescriptionOpen && (
            <p className="mb-2" style={{ fontSize: 14, lineHeight: 1.6 }}>
              {description}
            </p>
          )}

          <div style={{ borderTop: '1px solid #e6e6e6', paddingTop: 8, marginTop: 8 }}>
            <AccordionHeader isOpen={isBuyTheLookOpen} onToggle={() => setIsBuyTheLookOpen(!isBuyTheLookOpen)} hideBorder={true}>
              {t('product.buyTheLook')}
            </AccordionHeader>

            {isBuyTheLookOpen && (
              <>
                <div className="mb-2" style={{ fontSize: 14, color: '#666' }}>
                  {t('product.shopFullFit')}
                </div>

                <div className="d-flex gap-3">
                  <div style={{ width: '50%', height: 400, borderRadius: 8, overflow: 'hidden', border: '2px solid #2b74ff' }}>
                    <img src={whiteDressCloseup} alt="Full fit" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>

                  <div className="d-flex flex-column gap-3" style={{ width: '50%' }}>
                    <div style={{ width: '100%', height: 193, borderRadius: 8, overflow: 'hidden', border: '1px solid #e6e6e6' }}>
                      <img
                        src={whiteDressCloseup}
                        alt="Look detail 1"
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </div>

                    <div style={{ width: '100%', height: 193, borderRadius: 8, overflow: 'hidden', border: '1px solid #e6e6e6' }}>
                      <img
                        src={whiteDressCloseup}
                        alt="Look detail 2"
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
