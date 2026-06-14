import { PageHeader } from '../components/PageHeader';
import { phaseLabels } from '../data/defaults';
import { useAppData } from '../contexts/AppDataContext';
import { calculatePrices, estimateHours, formatCurrency, getComplexityLevel, getComplexityScore, getTotalHours } from '../lib/calculations';
import type { PhaseKey, PricingSettings } from '../types';

const pricingFields: Array<{ key: keyof PricingSettings; label: string; suffix?: string }> = [
  { key: 'hourlyRate', label: 'Valor da hora' },
  { key: 'taxPercent', label: 'Impostos', suffix: '%' },
  { key: 'riskMarginPercent', label: 'Margem de risco', suffix: '%' },
  { key: 'profitMarginPercent', label: 'Margem de lucro', suffix: '%' },
  { key: 'safetyReservePercent', label: 'Reserva comercial de seguranca', suffix: '%' },
];

const uniqueCostFields: Array<{ key: keyof PricingSettings; label: string }> = [
  { key: 'aiCreditsCost', label: 'Creditos de IA' },
  { key: 'domainCost', label: 'Dominio' },
  { key: 'otherCosts', label: 'Outros custos' },
];

const recurringCostFields: Array<{ key: keyof PricingSettings; label: string }> = [
  { key: 'hostingCost', label: 'Hospedagem' },
  { key: 'supabaseCost', label: 'Supabase' },
];

const maintenanceFields: Array<{ key: keyof PricingSettings; label: string }> = [
  { key: 'maintenanceBasicHours', label: 'Horas manutencao basica' },
  { key: 'maintenanceStandardHours', label: 'Horas manutencao padrao' },
  { key: 'maintenancePremiumHours', label: 'Horas manutencao premium' },
];

function NumberField({
  label,
  value,
  suffix,
  onChange,
}: {
  label: string;
  value: number;
  suffix?: string;
  onChange: (value: number) => void;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-slate-700">{label}</span>
      <div className="mt-1 flex rounded-md border border-slate-300 bg-white">
        <input
          className="focus-ring w-full rounded-md px-3 py-2"
          type="number"
          min={0}
          value={value}
          onChange={(event) => onChange(Number(event.target.value))}
        />
        {suffix && <span className="px-3 py-2 text-muted">{suffix}</span>}
      </div>
    </label>
  );
}

export function PricingPage() {
  const { pricingSettings, setPricingSettings, basePhaseHours, setBasePhaseHours, complexityMatrix } = useAppData();
  const level = getComplexityLevel(getComplexityScore(complexityMatrix));
  const estimatedHours = estimateHours(basePhaseHours, level);
  const totalHours = getTotalHours(estimatedHours);
  const prices = calculatePrices(totalHours, pricingSettings);

  return (
    <>
      <PageHeader title="Precificacao" description="Ajuste horas, custos e margens para adaptar a proposta ao seu modelo comercial." />
      <section className="grid gap-5 xl:grid-cols-[1fr_0.8fr]">
        <div className="rounded-md border border-slate-200 bg-white p-4 shadow-soft">
          <h3 className="font-bold text-ink">Parametros financeiros</h3>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {pricingFields.map((field) => (
              <NumberField
                key={field.key}
                label={field.label}
                value={pricingSettings[field.key]}
                suffix={field.suffix}
                onChange={(value) => setPricingSettings((current) => ({ ...current, [field.key]: value }))}
              />
            ))}
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-md border border-slate-200 p-4">
              <h4 className="font-semibold text-ink">Custos unicos do desenvolvimento</h4>
              <div className="mt-3 space-y-3">
                {uniqueCostFields.map((field) => (
                  <NumberField
                    key={field.key}
                    label={field.label}
                    value={pricingSettings[field.key]}
                    onChange={(value) => setPricingSettings((current) => ({ ...current, [field.key]: value }))}
                  />
                ))}
              </div>
            </div>
            <div className="rounded-md border border-slate-200 p-4">
              <h4 className="font-semibold text-ink">Custos recorrentes da manutencao</h4>
              <div className="mt-3 space-y-3">
                {recurringCostFields.map((field) => (
                  <NumberField
                    key={field.key}
                    label={field.label}
                    value={pricingSettings[field.key]}
                    onChange={(value) => setPricingSettings((current) => ({ ...current, [field.key]: value }))}
                  />
                ))}
              </div>
            </div>
          </div>
          <div className="mt-6 rounded-md border border-slate-200 p-4">
            <h4 className="font-semibold text-ink">Horas de manutencao mensal</h4>
            <div className="mt-3 grid gap-3 md:grid-cols-3">
              {maintenanceFields.map((field) => (
                <NumberField
                  key={field.key}
                  label={field.label}
                  value={pricingSettings[field.key]}
                  onChange={(value) => setPricingSettings((current) => ({ ...current, [field.key]: value }))}
                />
              ))}
            </div>
          </div>
        </div>
        <div className="space-y-5">
          <div className="rounded-md border border-slate-200 bg-white p-4 shadow-soft">
            <h3 className="font-bold text-ink">Horas base por fase</h3>
            <div className="mt-4 space-y-3">
              {Object.entries(basePhaseHours).map(([key, value]) => (
                <label key={key} className="flex items-center justify-between gap-3">
                  <span className="text-sm text-slate-700">{phaseLabels[key as PhaseKey]}</span>
                  <input
                    className="focus-ring w-24 rounded-md border border-slate-300 px-3 py-2 text-right"
                    type="number"
                    min={0}
                    value={value}
                    onChange={(event) => setBasePhaseHours((current) => ({ ...current, [key]: Number(event.target.value) }))}
                  />
                </label>
              ))}
            </div>
          </div>
          <div className="rounded-md border border-slate-200 bg-white p-4 shadow-soft">
            <h3 className="font-bold text-ink">Precos calculados</h3>
            <div className="mt-4 space-y-2 text-sm">
              <p className="flex justify-between"><span>Preco minimo</span><strong>{formatCurrency(prices.minimumPrice)}</strong></p>
              <p className="flex justify-between"><span>Preco recomendado</span><strong>{formatCurrency(prices.recommendedPrice)}</strong></p>
              <p className="flex justify-between"><span>Preco com reserva comercial</span><strong>{formatCurrency(prices.safePrice)}</strong></p>
              <p className="flex justify-between"><span>Mensalidade basica</span><strong>{formatCurrency(prices.maintenanceBasic)}</strong></p>
              <p className="flex justify-between"><span>Mensalidade padrao</span><strong>{formatCurrency(prices.maintenanceStandard)}</strong></p>
              <p className="flex justify-between"><span>Mensalidade premium</span><strong>{formatCurrency(prices.maintenancePremium)}</strong></p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
