class FinancialRatios {

    // ==========================
    // LIQUIDITY RATIOS
    // ==========================

    static currentRatio(currentAssets, currentLiabilities) {
        return currentAssets / currentLiabilities;
    }

    static quickRatio(currentAssets, inventory, currentLiabilities) {
        return (currentAssets - inventory) / currentLiabilities;
    }

    static cashRatio(cash, cashEquivalents, currentLiabilities) {
        return (cash + cashEquivalents) / currentLiabilities;
    }

    static workingCapital(currentAssets, currentLiabilities) {
        return currentAssets - currentLiabilities;
    }

    // ==========================
    // PROFITABILITY RATIOS
    // ==========================

    static grossProfitMargin(grossProfit, revenue) {
        return (grossProfit / revenue) * 100;
    }

    static operatingProfitMargin(operatingIncome, revenue) {
        return (operatingIncome / revenue) * 100;
    }

    static netProfitMargin(netIncome, revenue) {
        return (netIncome / revenue) * 100;
    }

    static returnOnAssets(netIncome, totalAssets) {
        return (netIncome / totalAssets) * 100;
    }

    static returnOnEquity(netIncome, shareholdersEquity) {
        return (netIncome / shareholdersEquity) * 100;
    }

    static returnOnCapitalEmployed(ebit, totalAssets, currentLiabilities) {
        return (ebit / (totalAssets - currentLiabilities)) * 100;
    }

    static returnOnInvestment(netProfit, investmentCost) {
        return (netProfit / investmentCost) * 100;
    }

    static earningsPerShare(netIncome, preferredDividends, weightedShares) {
        return (netIncome - preferredDividends) / weightedShares;
    }

    // ==========================
    // EFFICIENCY RATIOS
    // ==========================

    static assetTurnover(revenue, totalAssets) {
        return revenue / totalAssets;
    }

    static inventoryTurnover(costOfGoodsSold, averageInventory) {
        return costOfGoodsSold / averageInventory;
    }

    static inventoryDays(averageInventory, costOfGoodsSold) {
        return (averageInventory / costOfGoodsSold) * 365;
    }

    static receivablesTurnover(netCreditSales, averageReceivables) {
        return netCreditSales / averageReceivables;
    }

    static receivableDays(averageReceivables, netCreditSales) {
        return (averageReceivables / netCreditSales) * 365;
    }

    static payableTurnover(costOfGoodsSold, averageAccountsPayable) {
        return costOfGoodsSold / averageAccountsPayable;
    }

    static payableDays(averageAccountsPayable, costOfGoodsSold) {
        return (averageAccountsPayable / costOfGoodsSold) * 365;
    }

    static fixedAssetTurnover(netSales, netFixedAssets) {
        return netSales / netFixedAssets;
    }

    static workingCapitalTurnover(netSales, workingCapital) {
        return netSales / workingCapital;
    }

    // ==========================
    // SOLVENCY RATIOS
    // ==========================

    static debtRatio(totalLiabilities, totalAssets) {
        return (totalLiabilities / totalAssets) * 100;
    }

    static debtToEquity(totalDebt, shareholdersEquity) {
        return totalDebt / shareholdersEquity;
    }

    static equityRatio(totalEquity, totalAssets) {
        return (totalEquity / totalAssets) * 100;
    }

    static interestCoverage(ebit, interestExpense) {
        return ebit / interestExpense;
    }

    static debtServiceCoverage(netOperatingIncome, totalDebtService) {
        return netOperatingIncome / totalDebtService;
    }

    // ==========================
    // MARKET RATIOS
    // ==========================

    static priceEarningsRatio(sharePrice, earningsPerShare) {
        return sharePrice / earningsPerShare;
    }

    static bookValuePerShare(totalEquity, preferredEquity, sharesOutstanding) {
        return (totalEquity - preferredEquity) / sharesOutstanding;
    }

    static priceToBook(sharePrice, bookValuePerShare) {
        return sharePrice / bookValuePerShare;
    }

    static dividendYield(annualDividend, marketPrice) {
        return (annualDividend / marketPrice) * 100;
    }

    static dividendPayout(dividendPerShare, earningsPerShare) {
        return (dividendPerShare / earningsPerShare) * 100;
    }

    static marketCapitalization(sharePrice, sharesOutstanding) {
        return sharePrice * sharesOutstanding;
    }

    // ==========================
    // CASH FLOW RATIOS
    // ==========================

    static operatingCashFlowRatio(operatingCashFlow, currentLiabilities) {
        return operatingCashFlow / currentLiabilities;
    }

    static cashFlowMargin(operatingCashFlow, netSales) {
        return (operatingCashFlow / netSales) * 100;
    }

    static freeCashFlow(operatingCashFlow, capitalExpenditure) {
        return operatingCashFlow - capitalExpenditure;
    }

    static cashReturnOnAssets(operatingCashFlow, totalAssets) {
        return (operatingCashFlow / totalAssets) * 100;
    }

    // ==========================
    // VALUATION RATIOS
    // ==========================

    static enterpriseValue(marketCap, totalDebt, cash) {
        return marketCap + totalDebt - cash;
    }

    static evToEbitda(ev, ebitda) {
        return ev / ebitda;
    }

    static priceToSales(marketCap, revenue) {
        return marketCap / revenue;
    }

    static priceToCashFlow(marketCap, operatingCashFlow) {
        return marketCap / operatingCashFlow;
    }

}