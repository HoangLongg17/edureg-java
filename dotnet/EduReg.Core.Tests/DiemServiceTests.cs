using System;
using System.Collections.Generic;
using EduReg.Core;
using NUnit.Framework;

namespace EduReg.Core.Tests;

[TestFixture]
public class DiemServiceTests
{
    private static IEnumerable<TestCaseData> CacCaVongLap()
    {
        yield return new TestCaseData(Array.Empty<double>(), Array.Empty<int>(), 0.0)
            .SetName("TinhDiemTB_0PhanTu_Tra0");
        yield return new TestCaseData(new[] { 8.5 }, new[] { 2 }, 8.50)
            .SetName("TinhDiemTB_1PhanTu_TraDiemDon");
        yield return new TestCaseData(new[] { 8.0, 7.0 }, new[] { 3, 1 }, 7.75)
            .SetName("TinhDiemTB_2PhanTu_TinhTrongSo");
        yield return new TestCaseData(new[] { 7.5, 8.2, 9.1, 6.7 }, new[] { 2, 3, 1, 4 }, 7.55)
            .SetName("TinhDiemTB_NhieuPhanTu_TinhTrongSo");
        yield return new TestCaseData(new[] { 7.0, 7.1 }, new[] { 1, 2 }, 7.07)
            .SetName("TinhDiemTB_LamTronHaiChuSo");
    }

    [TestCaseSource(nameof(CacCaVongLap))]
    public void TinhDiemTB_VongLapVaLamTronDung(double[] diem, int[] tinChi, double mongDoi)
    {
        // Arrange: mỗi TestCaseData cung cấp điểm, tín chỉ và kết quả mong đợi.

        // Act
        double thucTe = DiemService.TinhDiemTB(diem, tinChi);

        // Assert
        Assert.That(thucTe, Is.EqualTo(mongDoi).Within(1e-9));
    }

    [Test]
    public void TinhDiemTB_HaiMangKhacDoDai_NemArgumentException()
    {
        // Arrange
        double[] diem = { 8.0 };
        int[] tinChi = Array.Empty<int>();

        // Act
        Action hanhDong = () => DiemService.TinhDiemTB(diem, tinChi);

        // Assert
        Assert.Throws<ArgumentException>(hanhDong);
    }
}
