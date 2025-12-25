import React from 'react';
import Card from './common/Card';
import { EDUCATION_DATA, RocketLaunchIcon } from '../constants';
import Button from './common/Button';
import { useTranslation } from '../utils/translation'; // Added import

const EducationPage: React.FC = () => {
  const { t } = useTranslation(); // Added translation hook
  
  return (
    <div className="pt-4">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-dark-gray mb-4">
            {t("educationPage.title")} <span className="text-primary-green">{t("educationPage.highlight")}</span>
          </h2>
          <p className="text-xl text-medium-gray mb-16">
            {t("educationPage.description")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {EDUCATION_DATA.map((course, index) => (
            <Card key={course.id} className="p-8 flex flex-col text-center items-center h-full animate-fade-in-up" style={{animationDelay: `${index * 100}ms`}}>
              <div className="bg-ultra-light-green text-primary-green rounded-xl p-5 mb-5 shadow-sm">
                <course.icon className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-dark-gray mb-3">{course.title}</h3>
              <p className="text-medium-gray text-base flex-grow mb-6">{course.description}</p>
              <Button variant="primary" size="md" className="mt-auto">
                {t("educationPage.buttonText")}
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EducationPage;