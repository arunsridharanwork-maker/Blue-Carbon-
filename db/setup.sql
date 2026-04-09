-- Blue Carbon Credit — PostgreSQL Database Setup
-- Run: psql -U postgres -f db/setup.sql

-- Create database (run separately if needed)
-- CREATE DATABASE bluecarbon;

-- Connect to the database
-- \c bluecarbon

-- USERS TABLE
CREATE TABLE IF NOT EXISTS users (
  id         SERIAL PRIMARY KEY,
  username   TEXT NOT NULL,
  email      TEXT NOT NULL UNIQUE,
  contact    TEXT NOT NULL,
  visit_date TEXT,
  visit_time TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- REPORTS TABLE
CREATE TABLE IF NOT EXISTS reports (
  id         SERIAL PRIMARY KEY,
  name       TEXT NOT NULL,
  sector     TEXT NOT NULL,
  company    TEXT NOT NULL,
  year       TEXT NOT NULL,
  file_name  TEXT NOT NULL,
  file_size  TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- SEED DATA (29 corporate reports)
INSERT INTO reports (name, sector, company, year, file_name, file_size) VALUES
('Annual Sustainability Report FY2024',   'Energy & Power',        'NTPC Limited',             'FY2023-24', 'NTPC_Sustainability_FY24.pdf',       '4.2 MB'),
('BRSR Filing FY2024',                    'Energy & Power',        'Tata Power',               'FY2023-24', 'TataPower_BRSR_FY24.pdf',           '3.1 MB'),
('Carbon Credit Purchase Report',         'Energy & Power',        'Adani Green',              'FY2023-24', 'AdaniGreen_Carbon_FY24.pdf',         '2.8 MB'),
('Annual Report FY2024',                  'Steel & Metals',        'Tata Steel',               'FY2023-24', 'TataSteel_Annual_FY24.pdf',          '5.6 MB'),
('Sustainability Disclosure',             'Steel & Metals',        'JSW Steel',                'FY2023-24', 'JSWSteel_Sustainability_FY24.pdf',    '3.4 MB'),
('BRSR Compliance Report',               'Steel & Metals',        'Hindalco',                 'FY2022-23', 'Hindalco_BRSR_FY23.pdf',            '2.9 MB'),
('Environmental Report FY2024',           'Cement & Construction', 'ACC Limited',              'FY2023-24', 'ACC_Environmental_FY24.pdf',         '3.7 MB'),
('Green Initiative Report',               'Cement & Construction', 'Ambuja Cements',           'FY2023-24', 'Ambuja_Green_FY24.pdf',              '2.5 MB'),
('Sustainability Report',                 'Cement & Construction', 'UltraTech Cement',         'FY2022-23', 'UltraTech_Sustainability_FY23.pdf',  '4.1 MB'),
('Carbon Neutrality Roadmap',             'Oil & Gas',             'Indian Oil Corporation',   'FY2023-24', 'IOC_Carbon_FY24.pdf',               '3.3 MB'),
('Annual BRSR Report',                   'Oil & Gas',             'BPCL',                     'FY2023-24', 'BPCL_BRSR_FY24.pdf',                '2.7 MB'),
('Emission Reduction Report',             'Oil & Gas',             'HPCL',                     'FY2022-23', 'HPCL_Emission_FY23.pdf',            '3.0 MB'),
('Sustainability Report FY2024',          'Chemicals',             'Reliance Industries',       'FY2023-24', 'Reliance_Sustainability_FY24.pdf',   '6.2 MB'),
('Green Chemistry Report',               'Chemicals',             'UPL Limited',               'FY2023-24', 'UPL_Green_FY24.pdf',                '2.4 MB'),
('BRSR Filing',                          'Chemicals',             'Pidilite Industries',       'FY2022-23', 'Pidilite_BRSR_FY23.pdf',            '1.8 MB'),
('EV Transition Report',                  'Automobiles',           'Mahindra & Mahindra',      'FY2023-24', 'Mahindra_EV_FY24.pdf',              '4.5 MB'),
('Sustainability Report',                 'Automobiles',           'Tata Motors',               'FY2023-24', 'TataMotors_Sustainability_FY24.pdf', '3.9 MB'),
('Carbon Offset Report',                  'Automobiles',           'Maruti Suzuki',             'FY2022-23', 'Maruti_Carbon_FY23.pdf',            '2.6 MB'),
('Aviation Carbon Report',                'Aviation',              'Air India',                 'FY2023-24', 'AirIndia_Carbon_FY24.pdf',          '2.1 MB'),
('Sustainability Disclosure',             'Aviation',              'IndiGo',                    'FY2023-24', 'IndiGo_Sustainability_FY24.pdf',     '1.9 MB'),
('SAF Initiative Report',                 'Aviation',              'SpiceJet',                  'FY2022-23', 'SpiceJet_SAF_FY23.pdf',             '1.7 MB'),
('Port Sustainability Report',            'Shipping & Ports',      'Adani Ports',               'FY2023-24', 'AdaniPorts_Sustainability_FY24.pdf', '3.6 MB'),
('Green Shipping Report',                 'Shipping & Ports',      'SCI',                       'FY2023-24', 'SCI_GreenShipping_FY24.pdf',        '2.2 MB'),
('BRSR Report',                          'Shipping & Ports',      'Cochin Shipyard',            'FY2022-23', 'CochinShipyard_BRSR_FY23.pdf',      '1.5 MB'),
('Fertilizer Sustainability Report',      'Fertilizers',           'Gujarat Narmada Valley',    'FY2023-24', 'GNFC_Sustainability_FY24.pdf',       '2.8 MB'),
('Green Production Report',              'Fertilizers',           'Coromandel International',  'FY2023-24', 'Coromandel_Green_FY24.pdf',         '2.0 MB'),
('Carbon Reduction Report',              'Fertilizers',           'Chambal Fertilizers',       'FY2022-23', 'Chambal_Carbon_FY23.pdf',           '1.6 MB'),
('Sustainable Textile Report',           'Textiles',              'Welspun India',              'FY2023-24', 'Welspun_Sustainable_FY24.pdf',      '2.3 MB'),
('BRSR Compliance Report',               'Textiles',              'Arvind Limited',             'FY2023-24', 'Arvind_BRSR_FY24.pdf',             '1.4 MB')
ON CONFLICT DO NOTHING;
