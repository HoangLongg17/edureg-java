namespace EduReg.Core;

public static class DiemService
{
    public static double TinhDiemTB(double[] diem, int[] tinChi)
    {
        ArgumentNullException.ThrowIfNull(diem);
        ArgumentNullException.ThrowIfNull(tinChi);

        if (diem.Length != tinChi.Length)
            throw new ArgumentException("Hai mảng điểm và tín chỉ phải cùng độ dài.", nameof(tinChi));

        if (diem.Length == 0)
            return 0;

        double tongDiemTinChi = 0;
        int tongTinChi = 0;
        for (int i = 0; i < diem.Length; i++)
        {
            tongDiemTinChi += diem[i] * tinChi[i];
            tongTinChi += tinChi[i];
        }

        if (tongTinChi == 0)
            return 0;

        return Math.Round(tongDiemTinChi / tongTinChi, 2, MidpointRounding.AwayFromZero);
    }
}
