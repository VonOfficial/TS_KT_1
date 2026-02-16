class Visa {
  private _country: string;
  private _isValid: boolean;
  private _year: number;

  constructor() {
    const countries = ["Арстоцка", "Колечия", "Орбистан"];
    this._country = countries[Math.floor(Math.random() * countries.length)];

    this._isValid = Math.random() > 0.5;

    this._year = Math.floor(Math.random() * 51) + 2000;
  }

  get country(): string {
    return this._country;
  }

  get isValid(): boolean {
    return this._isValid;
  }

  get year(): number {
    return this._year;
  }
  showInfo(): void {
    console.log(`Страна: ${this._country}`);
    console.log(`Подлинность: ${this._isValid ? "Подлинная" : "Поддельная"}`);
    console.log(`Год выдачи: ${this._year}`);
  }
}

class BorderGuard {
  checkVisa(visa: Visa): string {
    console.log(`\n=== Проверка визы ===`);
    visa.showInfo();
    console.log("Результат проверки:");

    if (visa.country !== "Арстоцка" && visa.country !== "Орбистан") {
      return " Враждебная страна";
    }

    if (!visa.isValid) {
      return " ПОДДЕЛКА!";
    }

    const currentYear = new Date().getFullYear();
    const visaAge = currentYear - visa.year;

    if (visa.year > currentYear) {
      return " Некорректный год выпуска";
    }

    if (visaAge > 5) {
      return " Некорректный год выпуска";
    }

    return " Въезд разрешен";
  }
}

function main(): void {
  console.log("=== СИМУЛЯТОР ПОГРАНИЧНИКА ===\n");

  const visas: Visa[] = [];
  const visaCount = 5;

  console.log(`Создано ${visaCount} виз для проверки:\n`);

  for (let i = 0; i < visaCount; i++) {
    visas.push(new Visa());
  }

  const borderGuard = new BorderGuard();
  console.log("Пограничник готов к проверке документов.\n");

  console.log("=".repeat(50) + "\n");

  visas.forEach((visa, index) => {
    console.log(`--- Пассажир ${index + 1} ---`);

    console.log("Информация о визе:");
    visa.showInfo();

    const checkResult = borderGuard.checkVisa(visa);

    console.log(`Результат проверки: ${checkResult}`);

    if (checkResult === "Въезд разрешен") {
      console.log("✅ Проход разрешен\n");
    } else {
      console.log("❌ Проход запрещен\n");
    }

    console.log("-".repeat(30) + "\n");
  });

  console.log("=".repeat(50));
  console.log("СТАТИСТИКА ПРОВЕРКИ:");

  let allowed = 0;
  let denied = 0;

  visas.forEach((visa) => {
    const result = borderGuard.checkVisa(visa);
    if (result === "Въезд разрешен") {
      allowed++;
    } else {
      denied++;
    }
  });

  console.log(`Всего проверено: ${visas.length}`);
  console.log(`Разрешено въездов: ${allowed}`);
  console.log(`Запрещено въездов: ${denied}`);
  console.log(
    `Процент успешных проверок: ${((allowed / visas.length) * 100).toFixed(1)}%`,
  );
  console.log("=".repeat(50));
}

main();
