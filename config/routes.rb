Rails.application.routes.draw do
  root to: "static#home"

  get "up" => "rails/health#show", as: :rails_health_check
end
