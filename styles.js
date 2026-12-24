/**
 * FlatStudio ABC v7.1 - Accompaniment Style Library (Categorized)
 * ===============================================================
 * Đã lọc bỏ các điệu quá thưa (mma_countrywaltz, mma_lullaby, mma_march, mma_chacha)
 * và phân nhóm theo thể loại: "Cơ bản", "Á Đông", "Latin", "Jazz".
 *
 * Bạn có thể tự thêm style mới bằng cách thêm 1 block vào window.FLATSTUDIO_STYLES
 * với trường "group" để tự động xếp vào đúng nhóm trên dropdown.
 */

window.FLATSTUDIO_STYLES = {
  "ballad": {
    "group": "Cơ bản",
    "label": "Ballad (Piano rải nhẹ)",
    "instruments": {
      "chord": "acoustic_grand_piano",
      "bass": "acoustic_bass",
      "synthChord": "piano"
    },
    "loopBeats": 4,
    "pattern": [
      {
        "beat": 0,
        "role": "bass",
        "note": "root",
        "dur": 3.8,
        "vel": 0.72
      },
      {
        "beat": 0,
        "role": "chord",
        "note": 0,
        "dur": 0.9,
        "vel": 0.45
      },
      {
        "beat": 0.5,
        "role": "chord",
        "note": 1,
        "dur": 0.9,
        "vel": 0.4
      },
      {
        "beat": 1,
        "role": "chord",
        "note": 2,
        "dur": 0.9,
        "vel": 0.44
      },
      {
        "beat": 1.5,
        "role": "chord",
        "note": 1,
        "dur": 0.9,
        "vel": 0.38
      },
      {
        "beat": 2,
        "role": "chord",
        "note": 0,
        "dur": 0.9,
        "vel": 0.45
      },
      {
        "beat": 2.5,
        "role": "chord",
        "note": 2,
        "dur": 0.9,
        "vel": 0.4
      },
      {
        "beat": 3,
        "role": "chord",
        "note": 1,
        "dur": 0.9,
        "vel": 0.42
      },
      {
        "beat": 3.5,
        "role": "chord",
        "note": 2,
        "dur": 0.9,
        "vel": 0.38
      }
    ]
  },
  "pop": {
    "group": "Cơ bản",
    "label": "Pop (Nhịp gọn)",
    "instruments": {
      "chord": "acoustic_grand_piano",
      "bass": "acoustic_bass",
      "synthChord": "piano"
    },
    "loopBeats": 4,
    "pattern": [
      {
        "beat": 0,
        "role": "bass",
        "note": "root",
        "dur": 1.8,
        "vel": 0.76
      },
      {
        "beat": 2,
        "role": "bass",
        "note": "root",
        "dur": 1.8,
        "vel": 0.68
      },
      {
        "beat": 0,
        "role": "chord",
        "note": "all",
        "dur": 0.7,
        "vel": 0.44
      },
      {
        "beat": 1,
        "role": "chord",
        "note": "all",
        "dur": 0.7,
        "vel": 0.3
      },
      {
        "beat": 2,
        "role": "chord",
        "note": "all",
        "dur": 0.7,
        "vel": 0.42
      },
      {
        "beat": 3,
        "role": "chord",
        "note": "all",
        "dur": 0.7,
        "vel": 0.3
      }
    ]
  },
  "arpeggio": {
    "group": "Cơ bản",
    "label": "Arpeggio (Rải 8 nốt mượt)",
    "instruments": {
      "chord": "acoustic_grand_piano",
      "bass": "acoustic_bass",
      "synthChord": "piano"
    },
    "loopBeats": 4,
    "pattern": [
      {
        "beat": 0,
        "role": "bass",
        "note": "root",
        "dur": 3.8,
        "vel": 0.66
      },
      {
        "beat": 0,
        "role": "chord",
        "note": 0,
        "dur": 1.0,
        "vel": 0.44
      },
      {
        "beat": 0.5,
        "role": "chord",
        "note": 1,
        "dur": 1.0,
        "vel": 0.4
      },
      {
        "beat": 1,
        "role": "chord",
        "note": 2,
        "dur": 1.0,
        "vel": 0.42
      },
      {
        "beat": 1.5,
        "role": "chord",
        "note": 3,
        "dur": 1.0,
        "vel": 0.38
      },
      {
        "beat": 2,
        "role": "chord",
        "note": 0,
        "dur": 1.0,
        "vel": 0.44
      },
      {
        "beat": 2.5,
        "role": "chord",
        "note": 1,
        "dur": 1.0,
        "vel": 0.4
      },
      {
        "beat": 3,
        "role": "chord",
        "note": 2,
        "dur": 1.0,
        "vel": 0.42
      },
      {
        "beat": 3.5,
        "role": "chord",
        "note": 3,
        "dur": 1.0,
        "vel": 0.38
      }
    ]
  },
  "pad": {
    "group": "Cơ bản",
    "label": "Strings Pad (Đệm dây êm)",
    "instruments": {
      "chord": "string_ensemble_1",
      "bass": "acoustic_bass",
      "synthChord": "pad"
    },
    "loopBeats": 4,
    "pattern": [
      {
        "beat": 0,
        "role": "bass",
        "note": "root",
        "dur": 3.9,
        "vel": 0.55
      },
      {
        "beat": 0,
        "role": "chord",
        "note": "all",
        "dur": 3.9,
        "vel": 0.38
      }
    ]
  },
  "classic": {
    "group": "Cơ bản",
    "label": "Classic (Alberti Bass)",
    "instruments": {
      "chord": "acoustic_grand_piano",
      "bass": "acoustic_grand_piano",
      "synthChord": "piano"
    },
    "loopBeats": 4,
    "pattern": [
      {
        "beat": 0,
        "role": "chord",
        "note": "alberti_low",
        "dur": 0.65,
        "vel": 0.54
      },
      {
        "beat": 0.5,
        "role": "chord",
        "note": "alberti_high",
        "dur": 0.65,
        "vel": 0.34
      },
      {
        "beat": 1,
        "role": "chord",
        "note": "alberti_mid",
        "dur": 0.65,
        "vel": 0.36
      },
      {
        "beat": 1.5,
        "role": "chord",
        "note": "alberti_high",
        "dur": 0.65,
        "vel": 0.34
      },
      {
        "beat": 2,
        "role": "chord",
        "note": "alberti_low",
        "dur": 0.65,
        "vel": 0.5
      },
      {
        "beat": 2.5,
        "role": "chord",
        "note": "alberti_high",
        "dur": 0.65,
        "vel": 0.34
      },
      {
        "beat": 3,
        "role": "chord",
        "note": "alberti_mid",
        "dur": 0.65,
        "vel": 0.36
      },
      {
        "beat": 3.5,
        "role": "chord",
        "note": "alberti_high",
        "dur": 0.65,
        "vel": 0.34
      }
    ]
  },
  "waltz": {
    "group": "Cơ bản",
    "label": "Waltz (3/4 Bùm-chát-chát)",
    "instruments": {
      "chord": "acoustic_grand_piano",
      "bass": "acoustic_bass",
      "synthChord": "piano"
    },
    "loopBeats": 3,
    "pattern": [
      {
        "beat": 0,
        "role": "bass",
        "note": "root",
        "dur": 0.95,
        "vel": 0.76
      },
      {
        "beat": 1,
        "role": "chord",
        "note": "all",
        "dur": 0.65,
        "vel": 0.38
      },
      {
        "beat": 2,
        "role": "chord",
        "note": "all",
        "dur": 0.65,
        "vel": 0.34
      }
    ]
  },
  "mma_waltz": {
    "group": "Cơ bản",
    "label": "MMA: Waltz 3/4",
    "instruments": {
      "chord": "acoustic_grand_piano",
      "bass": "acoustic_grand_piano",
      "synthChord": "piano"
    },
    "loopBeats": 3,
    "pattern": [
      {
        "beat": 0.0,
        "role": "bass",
        "note": "5th",
        "dur": 0.698,
        "vel": 0.45
      },
      {
        "beat": 0.0,
        "role": "bass",
        "note": "root",
        "dur": 0.797,
        "vel": 0.31
      },
      {
        "beat": 0.0,
        "role": "bass",
        "note": "root",
        "dur": 0.797,
        "vel": 0.63
      },
      {
        "beat": 0.0,
        "role": "chord",
        "note": 1,
        "dur": 0.797,
        "vel": 0.63
      },
      {
        "beat": 0.0,
        "role": "chord",
        "note": 2,
        "dur": 0.797,
        "vel": 0.63
      },
      {
        "beat": 1.0,
        "role": "bass",
        "note": "root",
        "dur": 0.5,
        "vel": 0.22
      },
      {
        "beat": 1.0,
        "role": "bass",
        "note": "root",
        "dur": 0.5,
        "vel": 0.45
      },
      {
        "beat": 1.0,
        "role": "chord",
        "note": 1,
        "dur": 0.5,
        "vel": 0.45
      },
      {
        "beat": 1.0,
        "role": "chord",
        "note": 2,
        "dur": 0.5,
        "vel": 0.45
      },
      {
        "beat": 1.5,
        "role": "bass",
        "note": "root",
        "dur": 0.5,
        "vel": 0.22
      },
      {
        "beat": 1.5,
        "role": "bass",
        "note": "root",
        "dur": 0.5,
        "vel": 0.45
      },
      {
        "beat": 1.5,
        "role": "chord",
        "note": 1,
        "dur": 0.5,
        "vel": 0.45
      },
      {
        "beat": 1.5,
        "role": "chord",
        "note": 2,
        "dur": 0.5,
        "vel": 0.45
      },
      {
        "beat": 2.0,
        "role": "bass",
        "note": "root",
        "dur": 0.797,
        "vel": 0.22
      },
      {
        "beat": 2.0,
        "role": "bass",
        "note": "root",
        "dur": 0.797,
        "vel": 0.45
      },
      {
        "beat": 2.0,
        "role": "chord",
        "note": 1,
        "dur": 0.797,
        "vel": 0.45
      },
      {
        "beat": 2.0,
        "role": "chord",
        "note": 2,
        "dur": 0.797,
        "vel": 0.45
      }
    ]
  },
  "mma_folkballad": {
    "group": "Cơ bản",
    "label": "MMA: Folk Ballad",
    "instruments": {
      "chord": "acoustic_guitar_nylon",
      "bass": "acoustic_guitar_nylon",
      "synthChord": "piano"
    },
    "loopBeats": 4,
    "pattern": [
      {
        "beat": 0.016,
        "role": "chord",
        "note": 0,
        "dur": 1.0,
        "vel": 0.69
      },
      {
        "beat": 0.026,
        "role": "bass",
        "note": "root",
        "dur": 0.896,
        "vel": 0.7
      },
      {
        "beat": 0.042,
        "role": "chord",
        "note": 0,
        "dur": 0.974,
        "vel": 0.58
      },
      {
        "beat": 0.984,
        "role": "chord",
        "note": 3,
        "dur": 1.0,
        "vel": 0.72
      },
      {
        "beat": 1.047,
        "role": "chord",
        "note": 0,
        "dur": 0.974,
        "vel": 0.57
      },
      {
        "beat": 1.99,
        "role": "bass",
        "note": "root",
        "dur": 0.896,
        "vel": 0.73
      },
      {
        "beat": 1.99,
        "role": "chord",
        "note": 2,
        "dur": 0.5,
        "vel": 0.53
      },
      {
        "beat": 2.042,
        "role": "chord",
        "note": 0,
        "dur": 0.479,
        "vel": 0.43
      },
      {
        "beat": 2.516,
        "role": "chord",
        "note": 1,
        "dur": 0.474,
        "vel": 0.5
      },
      {
        "beat": 2.516,
        "role": "chord",
        "note": 1,
        "dur": 0.5,
        "vel": 0.61
      },
      {
        "beat": 2.995,
        "role": "chord",
        "note": 0,
        "dur": 1.0,
        "vel": 0.69
      },
      {
        "beat": 3.036,
        "role": "bass",
        "note": "root",
        "dur": 0.974,
        "vel": 0.57
      },
      {
        "beat": 3.505,
        "role": "chord",
        "note": 2,
        "dur": 0.448,
        "vel": 0.65
      }
    ]
  },
  "mma_slowrock": {
    "group": "Cơ bản",
    "label": "MMA: Slow Rock",
    "instruments": {
      "chord": "acoustic_guitar_nylon",
      "bass": "acoustic_bass",
      "synthChord": "piano"
    },
    "loopBeats": 4,
    "pattern": [
      {
        "beat": 0.0,
        "role": "chord",
        "note": "all",
        "dur": 0.5,
        "vel": 0.51
      },
      {
        "beat": 0.01,
        "role": "bass",
        "note": "root",
        "dur": 1.0,
        "vel": 0.7
      },
      {
        "beat": 0.667,
        "role": "chord",
        "note": "all",
        "dur": 0.33,
        "vel": 0.51
      },
      {
        "beat": 1.333,
        "role": "chord",
        "note": "all",
        "dur": 0.5,
        "vel": 0.5
      },
      {
        "beat": 2.0,
        "role": "chord",
        "note": "all",
        "dur": 0.5,
        "vel": 0.5
      },
      {
        "beat": 2.026,
        "role": "bass",
        "note": "root",
        "dur": 1.0,
        "vel": 0.69
      },
      {
        "beat": 2.667,
        "role": "chord",
        "note": "all",
        "dur": 0.33,
        "vel": 0.5
      },
      {
        "beat": 3.333,
        "role": "chord",
        "note": "all",
        "dur": 0.5,
        "vel": 0.51
      }
    ]
  },
  "mma_serenade": {
    "group": "Cơ bản",
    "label": "MMA: Serenade",
    "instruments": {
      "chord": "string_ensemble_1",
      "bass": "acoustic_bass",
      "synthChord": "pad"
    },
    "loopBeats": 4,
    "pattern": [
      {
        "beat": 0.0,
        "role": "bass",
        "note": "root",
        "dur": 0.448,
        "vel": 0.75
      },
      {
        "beat": 0.0,
        "role": "chord",
        "note": "all",
        "dur": 1.17,
        "vel": 0.42
      },
      {
        "beat": 1.0,
        "role": "bass",
        "note": "root",
        "dur": 0.896,
        "vel": 0.79
      },
      {
        "beat": 1.0,
        "role": "chord",
        "note": "all",
        "dur": 0.45,
        "vel": 0.34
      },
      {
        "beat": 2.0,
        "role": "bass",
        "note": "5th",
        "dur": 0.896,
        "vel": 0.83
      },
      {
        "beat": 2.0,
        "role": "chord",
        "note": "all",
        "dur": 0.77,
        "vel": 0.41
      },
      {
        "beat": 3.0,
        "role": "bass",
        "note": "5th",
        "dur": 0.448,
        "vel": 0.83
      },
      {
        "beat": 3.0,
        "role": "chord",
        "note": "all",
        "dur": 0.45,
        "vel": 0.34
      }
    ]
  },
  "mma_polka": {
    "group": "Cơ bản",
    "label": "MMA: Polka",
    "instruments": {
      "chord": "accordion",
      "bass": "acoustic_bass",
      "synthChord": "piano"
    },
    "loopBeats": 4,
    "pattern": [
      {
        "beat": 0.0,
        "role": "bass",
        "note": "root",
        "dur": 0.599,
        "vel": 0.68
      },
      {
        "beat": 0.0,
        "role": "chord",
        "note": "all",
        "dur": 0.7,
        "vel": 0.43
      },
      {
        "beat": 1.0,
        "role": "chord",
        "note": 3,
        "dur": 0.797,
        "vel": 0.45
      },
      {
        "beat": 1.021,
        "role": "chord",
        "note": 0,
        "dur": 0.776,
        "vel": 0.22
      },
      {
        "beat": 1.042,
        "role": "chord",
        "note": 1,
        "dur": 0.755,
        "vel": 0.45
      },
      {
        "beat": 1.062,
        "role": "chord",
        "note": 2,
        "dur": 0.734,
        "vel": 0.45
      },
      {
        "beat": 2.0,
        "role": "bass",
        "note": "5th",
        "dur": 0.599,
        "vel": 0.69
      },
      {
        "beat": 2.0,
        "role": "chord",
        "note": "all",
        "dur": 0.7,
        "vel": 0.39
      },
      {
        "beat": 3.0,
        "role": "chord",
        "note": 3,
        "dur": 0.797,
        "vel": 0.45
      },
      {
        "beat": 3.021,
        "role": "chord",
        "note": 0,
        "dur": 0.776,
        "vel": 0.22
      },
      {
        "beat": 3.042,
        "role": "chord",
        "note": 1,
        "dur": 0.755,
        "vel": 0.45
      },
      {
        "beat": 3.062,
        "role": "chord",
        "note": 2,
        "dur": 0.734,
        "vel": 0.45
      }
    ]
  },
  "co_phong_koto": {
    "group": "Á Đông",
    "label": "Cổ Phong (Đàn Tranh / Koto)",
    "instruments": {
      "chord": "koto",
      "bass": "acoustic_bass",
      "synthChord": "piano"
    },
    "loopBeats": 4,
    "pattern": [
      {
        "beat": 0,
        "role": "bass",
        "note": "root",
        "dur": 2.0,
        "vel": 0.65
      },
      {
        "beat": 0,
        "role": "chord",
        "note": 0,
        "dur": 0.75,
        "vel": 0.58
      },
      {
        "beat": 0.5,
        "role": "chord",
        "note": 2,
        "dur": 0.75,
        "vel": 0.52
      },
      {
        "beat": 1,
        "role": "chord",
        "note": 1,
        "dur": 0.75,
        "vel": 0.5
      },
      {
        "beat": 1.5,
        "role": "chord",
        "note": 2,
        "dur": 0.75,
        "vel": 0.46
      },
      {
        "beat": 2,
        "role": "bass",
        "note": "5th",
        "dur": 1.8,
        "vel": 0.58
      },
      {
        "beat": 2,
        "role": "chord",
        "note": 0,
        "dur": 0.75,
        "vel": 0.56
      },
      {
        "beat": 2.5,
        "role": "chord",
        "note": 1,
        "dur": 0.75,
        "vel": 0.48
      },
      {
        "beat": 3,
        "role": "chord",
        "note": 2,
        "dur": 0.75,
        "vel": 0.52
      },
      {
        "beat": 3.25,
        "role": "chord",
        "note": 1,
        "dur": 0.5,
        "vel": 0.44
      },
      {
        "beat": 3.5,
        "role": "chord",
        "note": 0,
        "dur": 0.6,
        "vel": 0.46
      }
    ]
  },
  "ghibli_harp": {
    "group": "Á Đông",
    "label": "Anime / Ghibli (Harp rải êm)",
    "instruments": {
      "chord": "orchestral_harp",
      "bass": "acoustic_bass",
      "synthChord": "piano"
    },
    "loopBeats": 4,
    "pattern": [
      {
        "beat": 0,
        "role": "bass",
        "note": "root",
        "dur": 3.8,
        "vel": 0.6
      },
      {
        "beat": 0,
        "role": "chord",
        "note": 0,
        "dur": 1.2,
        "vel": 0.48
      },
      {
        "beat": 0.5,
        "role": "chord",
        "note": 1,
        "dur": 1.2,
        "vel": 0.44
      },
      {
        "beat": 1,
        "role": "chord",
        "note": 2,
        "dur": 1.2,
        "vel": 0.46
      },
      {
        "beat": 1.5,
        "role": "chord",
        "note": 3,
        "dur": 1.2,
        "vel": 0.42
      },
      {
        "beat": 2,
        "role": "chord",
        "note": 2,
        "dur": 1.2,
        "vel": 0.44
      },
      {
        "beat": 2.5,
        "role": "chord",
        "note": 1,
        "dur": 1.2,
        "vel": 0.4
      },
      {
        "beat": 3,
        "role": "chord",
        "note": 0,
        "dur": 1.0,
        "vel": 0.42
      },
      {
        "beat": 3.5,
        "role": "chord",
        "note": 2,
        "dur": 0.8,
        "vel": 0.38
      }
    ]
  },
  "vpop_ballad": {
    "group": "Á Đông",
    "label": "V-Pop / C-Pop Ballad (Rải chậm)",
    "instruments": {
      "chord": "acoustic_grand_piano",
      "bass": "acoustic_bass",
      "synthChord": "piano"
    },
    "loopBeats": 4,
    "pattern": [
      {
        "beat": 0,
        "role": "bass",
        "note": "root",
        "dur": 3.8,
        "vel": 0.72
      },
      {
        "beat": 0,
        "role": "chord",
        "note": "all",
        "dur": 1.4,
        "vel": 0.42
      },
      {
        "beat": 1.5,
        "role": "chord",
        "note": 2,
        "dur": 0.8,
        "vel": 0.36
      },
      {
        "beat": 2,
        "role": "chord",
        "note": 1,
        "dur": 0.9,
        "vel": 0.38
      },
      {
        "beat": 2.5,
        "role": "chord",
        "note": 0,
        "dur": 0.8,
        "vel": 0.36
      },
      {
        "beat": 3,
        "role": "chord",
        "note": "all",
        "dur": 0.9,
        "vel": 0.4
      },
      {
        "beat": 3.5,
        "role": "chord",
        "note": 2,
        "dur": 0.6,
        "vel": 0.34
      }
    ]
  },
  "slow_surf_vn": {
    "group": "Á Đông",
    "label": "Slow Surf / Nhạc Trữ Tình (Chùm 3)",
    "instruments": {
      "chord": "acoustic_guitar_nylon",
      "bass": "acoustic_bass",
      "synthChord": "piano"
    },
    "loopBeats": 4,
    "pattern": [
      {
        "beat": 0,
        "role": "bass",
        "note": "root",
        "dur": 1.9,
        "vel": 0.74
      },
      {
        "beat": 0.33,
        "role": "chord",
        "note": 0,
        "dur": 0.45,
        "vel": 0.38
      },
      {
        "beat": 0.66,
        "role": "chord",
        "note": 1,
        "dur": 0.45,
        "vel": 0.38
      },
      {
        "beat": 1,
        "role": "chord",
        "note": 2,
        "dur": 0.45,
        "vel": 0.42
      },
      {
        "beat": 1.33,
        "role": "chord",
        "note": 1,
        "dur": 0.45,
        "vel": 0.36
      },
      {
        "beat": 1.66,
        "role": "chord",
        "note": 0,
        "dur": 0.45,
        "vel": 0.36
      },
      {
        "beat": 2,
        "role": "bass",
        "note": "5th",
        "dur": 1.9,
        "vel": 0.66
      },
      {
        "beat": 2.33,
        "role": "chord",
        "note": 0,
        "dur": 0.45,
        "vel": 0.38
      },
      {
        "beat": 2.66,
        "role": "chord",
        "note": 1,
        "dur": 0.45,
        "vel": 0.38
      },
      {
        "beat": 3,
        "role": "chord",
        "note": 2,
        "dur": 0.45,
        "vel": 0.42
      },
      {
        "beat": 3.33,
        "role": "chord",
        "note": 1,
        "dur": 0.45,
        "vel": 0.36
      },
      {
        "beat": 3.66,
        "role": "chord",
        "note": 0,
        "dur": 0.45,
        "vel": 0.36
      }
    ]
  },
  "dan_ca_34": {
    "group": "Á Đông",
    "label": "Dân Ca / Ru 3/4 (Koto + Bass)",
    "instruments": {
      "chord": "koto",
      "bass": "acoustic_bass",
      "synthChord": "piano"
    },
    "loopBeats": 3,
    "pattern": [
      {
        "beat": 0,
        "role": "bass",
        "note": "root",
        "dur": 1.8,
        "vel": 0.68
      },
      {
        "beat": 0,
        "role": "chord",
        "note": 0,
        "dur": 0.9,
        "vel": 0.5
      },
      {
        "beat": 1,
        "role": "chord",
        "note": 1,
        "dur": 0.9,
        "vel": 0.46
      },
      {
        "beat": 1.5,
        "role": "chord",
        "note": 2,
        "dur": 0.7,
        "vel": 0.44
      },
      {
        "beat": 2,
        "role": "chord",
        "note": 1,
        "dur": 0.9,
        "vel": 0.44
      }
    ]
  },
  "shamisen_folk": {
    "group": "Á Đông",
    "label": "Shamisen / Nhịp Dân Gian Nhật",
    "instruments": {
      "chord": "shamisen",
      "bass": "acoustic_bass",
      "synthChord": "piano"
    },
    "loopBeats": 4,
    "pattern": [
      {
        "beat": 0,
        "role": "bass",
        "note": "root",
        "dur": 0.9,
        "vel": 0.76
      },
      {
        "beat": 0,
        "role": "chord",
        "note": 0,
        "dur": 0.45,
        "vel": 0.56
      },
      {
        "beat": 0.5,
        "role": "chord",
        "note": 2,
        "dur": 0.45,
        "vel": 0.48
      },
      {
        "beat": 1,
        "role": "chord",
        "note": 0,
        "dur": 0.45,
        "vel": 0.52
      },
      {
        "beat": 2,
        "role": "bass",
        "note": "5th",
        "dur": 0.9,
        "vel": 0.7
      },
      {
        "beat": 2,
        "role": "chord",
        "note": 2,
        "dur": 0.45,
        "vel": 0.54
      },
      {
        "beat": 2.5,
        "role": "chord",
        "note": 1,
        "dur": 0.45,
        "vel": 0.48
      },
      {
        "beat": 3,
        "role": "chord",
        "note": 0,
        "dur": 0.45,
        "vel": 0.52
      },
      {
        "beat": 3.5,
        "role": "chord",
        "note": 2,
        "dur": 0.45,
        "vel": 0.5
      }
    ]
  },
  "bossa": {
    "group": "Latin",
    "label": "Bossa Nova (Guitar Nylon)",
    "instruments": {
      "chord": "acoustic_guitar_nylon",
      "bass": "acoustic_bass",
      "synthChord": "piano"
    },
    "loopBeats": 4,
    "pattern": [
      {
        "beat": 0,
        "role": "bass",
        "note": "root",
        "dur": 1.4,
        "vel": 0.72
      },
      {
        "beat": 1.5,
        "role": "bass",
        "note": "5th",
        "dur": 0.45,
        "vel": 0.52
      },
      {
        "beat": 2,
        "role": "bass",
        "note": "5th",
        "dur": 1.4,
        "vel": 0.64
      },
      {
        "beat": 3.5,
        "role": "bass",
        "note": "root",
        "dur": 0.45,
        "vel": 0.5
      },
      {
        "beat": 0,
        "role": "chord",
        "note": "all",
        "dur": 0.65,
        "vel": 0.38
      },
      {
        "beat": 1.5,
        "role": "chord",
        "note": "all",
        "dur": 0.75,
        "vel": 0.36
      },
      {
        "beat": 3,
        "role": "chord",
        "note": "all",
        "dur": 0.65,
        "vel": 0.34
      }
    ]
  },
  "mma_bossa": {
    "group": "Latin",
    "label": "MMA: Bossa Nova",
    "instruments": {
      "chord": "acoustic_grand_piano",
      "bass": "acoustic_bass",
      "synthChord": "piano"
    },
    "loopBeats": 4,
    "pattern": [
      {
        "beat": 0.0,
        "role": "bass",
        "note": "root",
        "dur": 0.698,
        "vel": 0.95
      },
      {
        "beat": 0.5,
        "role": "chord",
        "note": 3,
        "dur": 0.75,
        "vel": 0.57
      },
      {
        "beat": 0.526,
        "role": "chord",
        "note": 0,
        "dur": 0.724,
        "vel": 0.28
      },
      {
        "beat": 0.552,
        "role": "chord",
        "note": 1,
        "dur": 0.698,
        "vel": 0.57
      },
      {
        "beat": 0.578,
        "role": "chord",
        "note": 2,
        "dur": 0.672,
        "vel": 0.57
      },
      {
        "beat": 1.5,
        "role": "chord",
        "note": 3,
        "dur": 0.5,
        "vel": 0.57
      },
      {
        "beat": 1.526,
        "role": "chord",
        "note": 0,
        "dur": 0.5,
        "vel": 0.28
      },
      {
        "beat": 1.552,
        "role": "chord",
        "note": 1,
        "dur": 0.5,
        "vel": 0.57
      },
      {
        "beat": 1.578,
        "role": "chord",
        "note": 2,
        "dur": 0.5,
        "vel": 0.57
      },
      {
        "beat": 2.0,
        "role": "bass",
        "note": "5th",
        "dur": 0.698,
        "vel": 0.7
      },
      {
        "beat": 2.0,
        "role": "chord",
        "note": 3,
        "dur": 0.75,
        "vel": 0.64
      },
      {
        "beat": 2.026,
        "role": "chord",
        "note": 0,
        "dur": 0.724,
        "vel": 0.31
      },
      {
        "beat": 2.052,
        "role": "chord",
        "note": 1,
        "dur": 0.698,
        "vel": 0.64
      },
      {
        "beat": 2.078,
        "role": "chord",
        "note": 2,
        "dur": 0.672,
        "vel": 0.64
      },
      {
        "beat": 3.0,
        "role": "chord",
        "note": 3,
        "dur": 0.75,
        "vel": 0.57
      },
      {
        "beat": 3.026,
        "role": "chord",
        "note": 0,
        "dur": 0.724,
        "vel": 0.28
      },
      {
        "beat": 3.052,
        "role": "chord",
        "note": 1,
        "dur": 0.698,
        "vel": 0.57
      },
      {
        "beat": 3.078,
        "role": "chord",
        "note": 2,
        "dur": 0.672,
        "vel": 0.57
      }
    ]
  },
  "tango": {
    "group": "Latin",
    "label": "Tango (Staccato)",
    "instruments": {
      "chord": "accordion",
      "bass": "acoustic_bass",
      "synthChord": "piano"
    },
    "loopBeats": 4,
    "pattern": [
      {
        "beat": 0,
        "role": "bass",
        "note": "root",
        "dur": 0.45,
        "vel": 0.8
      },
      {
        "beat": 0,
        "role": "chord",
        "note": "all",
        "dur": 0.35,
        "vel": 0.48
      },
      {
        "beat": 1,
        "role": "bass",
        "note": "5th",
        "dur": 0.45,
        "vel": 0.68
      },
      {
        "beat": 2,
        "role": "bass",
        "note": "root",
        "dur": 0.45,
        "vel": 0.76
      },
      {
        "beat": 2,
        "role": "chord",
        "note": "all",
        "dur": 0.35,
        "vel": 0.44
      },
      {
        "beat": 3,
        "role": "bass",
        "note": "5th",
        "dur": 0.35,
        "vel": 0.66
      },
      {
        "beat": 3.5,
        "role": "chord",
        "note": "all",
        "dur": 0.35,
        "vel": 0.54
      }
    ]
  },
  "mma_tango": {
    "group": "Latin",
    "label": "MMA: Tango",
    "instruments": {
      "chord": "acoustic_grand_piano",
      "bass": "acoustic_bass",
      "synthChord": "piano"
    },
    "loopBeats": 4,
    "pattern": [
      {
        "beat": 0.005,
        "role": "bass",
        "note": "root",
        "dur": 0.599,
        "vel": 0.75
      },
      {
        "beat": 0.5,
        "role": "chord",
        "note": "all",
        "dur": 0.51,
        "vel": 0.51
      },
      {
        "beat": 0.984,
        "role": "bass",
        "note": "root",
        "dur": 0.599,
        "vel": 0.75
      },
      {
        "beat": 0.99,
        "role": "chord",
        "note": 3,
        "dur": 0.349,
        "vel": 0.85
      },
      {
        "beat": 1.5,
        "role": "chord",
        "note": "all",
        "dur": 0.4,
        "vel": 0.54
      },
      {
        "beat": 1.974,
        "role": "bass",
        "note": "root",
        "dur": 0.599,
        "vel": 0.75
      },
      {
        "beat": 1.99,
        "role": "chord",
        "note": 1,
        "dur": 0.349,
        "vel": 0.71
      },
      {
        "beat": 2.0,
        "role": "chord",
        "note": 1,
        "dur": 0.495,
        "vel": 0.57
      },
      {
        "beat": 2.526,
        "role": "chord",
        "note": 0,
        "dur": 0.698,
        "vel": 0.7
      },
      {
        "beat": 2.974,
        "role": "bass",
        "note": "5th",
        "dur": 0.599,
        "vel": 0.75
      },
      {
        "beat": 3.0,
        "role": "chord",
        "note": "all",
        "dur": 0.4,
        "vel": 0.5
      }
    ]
  },
  "bolero": {
    "group": "Latin",
    "label": "Bolero / Rumba chậm",
    "instruments": {
      "chord": "acoustic_guitar_nylon",
      "bass": "acoustic_bass",
      "synthChord": "piano"
    },
    "loopBeats": 4,
    "pattern": [
      {
        "beat": 0,
        "role": "bass",
        "note": "root",
        "dur": 1.8,
        "vel": 0.74
      },
      {
        "beat": 2,
        "role": "bass",
        "note": "5th",
        "dur": 0.9,
        "vel": 0.62
      },
      {
        "beat": 3,
        "role": "bass",
        "note": "root",
        "dur": 0.9,
        "vel": 0.66
      },
      {
        "beat": 0.5,
        "role": "chord",
        "note": 0,
        "dur": 0.5,
        "vel": 0.34
      },
      {
        "beat": 1,
        "role": "chord",
        "note": "all",
        "dur": 0.45,
        "vel": 0.4
      },
      {
        "beat": 1.5,
        "role": "chord",
        "note": "all",
        "dur": 0.45,
        "vel": 0.36
      },
      {
        "beat": 2.5,
        "role": "chord",
        "note": "all",
        "dur": 0.45,
        "vel": 0.38
      },
      {
        "beat": 3.5,
        "role": "chord",
        "note": "all",
        "dur": 0.45,
        "vel": 0.36
      }
    ]
  },
  "mma_bolero": {
    "group": "Latin",
    "label": "MMA: Slow Bolero",
    "instruments": {
      "chord": "acoustic_grand_piano",
      "bass": "electric_bass_finger",
      "synthChord": "piano"
    },
    "loopBeats": 4,
    "pattern": [
      {
        "beat": 0.0,
        "role": "bass",
        "note": "root",
        "dur": 1.599,
        "vel": 0.83
      },
      {
        "beat": 0.0,
        "role": "chord",
        "note": "all",
        "dur": 2.44,
        "vel": 0.5
      },
      {
        "beat": 1.0,
        "role": "chord",
        "note": "all",
        "dur": 1.0,
        "vel": 0.39
      },
      {
        "beat": 2.0,
        "role": "bass",
        "note": "root",
        "dur": 0.797,
        "vel": 0.15
      },
      {
        "beat": 2.0,
        "role": "chord",
        "note": "all",
        "dur": 1.0,
        "vel": 0.39
      },
      {
        "beat": 3.0,
        "role": "bass",
        "note": "5th",
        "dur": 0.797,
        "vel": 0.83
      },
      {
        "beat": 3.0,
        "role": "chord",
        "note": "all",
        "dur": 1.0,
        "vel": 0.39
      }
    ]
  },
  "mma_rhumba": {
    "group": "Latin",
    "label": "MMA: Rhumba",
    "instruments": {
      "chord": "acoustic_grand_piano",
      "bass": "fretless_bass",
      "synthChord": "piano"
    },
    "loopBeats": 4,
    "pattern": [
      {
        "beat": 0.021,
        "role": "bass",
        "note": "root",
        "dur": 0.547,
        "vel": 0.73
      },
      {
        "beat": 1.0,
        "role": "chord",
        "note": "all",
        "dur": 0.93,
        "vel": 0.49
      },
      {
        "beat": 1.484,
        "role": "bass",
        "note": "root",
        "dur": 0.547,
        "vel": 0.67
      },
      {
        "beat": 2.5,
        "role": "chord",
        "note": "all",
        "dur": 0.93,
        "vel": 0.48
      },
      {
        "beat": 3.021,
        "role": "bass",
        "note": "root",
        "dur": 0.547,
        "vel": 0.57
      },
      {
        "beat": 3.5,
        "role": "chord",
        "note": "all",
        "dur": 0.5,
        "vel": 0.51
      }
    ]
  },
  "mma_mambo": {
    "group": "Latin",
    "label": "MMA: Mambo",
    "instruments": {
      "chord": "acoustic_grand_piano",
      "bass": "acoustic_bass",
      "synthChord": "piano"
    },
    "loopBeats": 4,
    "pattern": [
      {
        "beat": 0.0,
        "role": "bass",
        "note": "root",
        "dur": 1.198,
        "vel": 0.95
      },
      {
        "beat": 0.0,
        "role": "chord",
        "note": "all",
        "dur": 0.39,
        "vel": 0.61
      },
      {
        "beat": 0.5,
        "role": "chord",
        "note": 1,
        "dur": 0.396,
        "vel": 0.71
      },
      {
        "beat": 0.5,
        "role": "chord",
        "note": 2,
        "dur": 0.38,
        "vel": 0.57
      },
      {
        "beat": 1.0,
        "role": "chord",
        "note": "all",
        "dur": 0.39,
        "vel": 0.58
      },
      {
        "beat": 1.5,
        "role": "bass",
        "note": "root",
        "dur": 0.38,
        "vel": 0.57
      },
      {
        "beat": 1.5,
        "role": "bass",
        "note": "5th",
        "dur": 1.198,
        "vel": 0.95
      },
      {
        "beat": 1.5,
        "role": "chord",
        "note": "all",
        "dur": 0.4,
        "vel": 0.62
      },
      {
        "beat": 2.0,
        "role": "chord",
        "note": "all",
        "dur": 0.39,
        "vel": 0.61
      },
      {
        "beat": 2.5,
        "role": "chord",
        "note": 1,
        "dur": 0.396,
        "vel": 0.71
      },
      {
        "beat": 2.5,
        "role": "chord",
        "note": 2,
        "dur": 0.38,
        "vel": 0.57
      },
      {
        "beat": 3.0,
        "role": "bass",
        "note": "root",
        "dur": 1.599,
        "vel": 0.95
      },
      {
        "beat": 3.0,
        "role": "chord",
        "note": "all",
        "dur": 0.39,
        "vel": 0.58
      },
      {
        "beat": 3.5,
        "role": "chord",
        "note": "all",
        "dur": 0.39,
        "vel": 0.61
      }
    ]
  },
  "mma_beguine": {
    "group": "Latin",
    "label": "MMA: Beguine",
    "instruments": {
      "chord": "acoustic_grand_piano",
      "bass": "fretless_bass",
      "synthChord": "piano"
    },
    "loopBeats": 4,
    "pattern": [
      {
        "beat": 0.0,
        "role": "bass",
        "note": "root",
        "dur": 0.599,
        "vel": 0.69
      },
      {
        "beat": 0.0,
        "role": "chord",
        "note": "all",
        "dur": 0.9,
        "vel": 0.79
      },
      {
        "beat": 1.0,
        "role": "chord",
        "note": "all",
        "dur": 0.9,
        "vel": 0.66
      },
      {
        "beat": 1.5,
        "role": "bass",
        "note": "5th",
        "dur": 0.5,
        "vel": 0.45
      },
      {
        "beat": 2.0,
        "role": "bass",
        "note": "5th",
        "dur": 0.599,
        "vel": 0.57
      },
      {
        "beat": 3.0,
        "role": "chord",
        "note": "all",
        "dur": 0.9,
        "vel": 0.66
      }
    ]
  },
  "mma_calypso": {
    "group": "Latin",
    "label": "MMA: Calypso",
    "instruments": {
      "chord": "acoustic_grand_piano",
      "bass": "acoustic_bass",
      "synthChord": "piano"
    },
    "loopBeats": 4,
    "pattern": [
      {
        "beat": 0.0,
        "role": "bass",
        "note": "root",
        "dur": 0.896,
        "vel": 0.92
      },
      {
        "beat": 0.005,
        "role": "chord",
        "note": 0,
        "dur": 0.896,
        "vel": 0.45
      },
      {
        "beat": 0.031,
        "role": "chord",
        "note": 0,
        "dur": 0.865,
        "vel": 0.57
      },
      {
        "beat": 0.083,
        "role": "chord",
        "note": "all",
        "dur": 0.8,
        "vel": 0.57
      },
      {
        "beat": 1.505,
        "role": "chord",
        "note": 0,
        "dur": 0.224,
        "vel": 0.4
      },
      {
        "beat": 1.583,
        "role": "chord",
        "note": "all",
        "dur": 0.15,
        "vel": 0.51
      },
      {
        "beat": 1.984,
        "role": "bass",
        "note": "root",
        "dur": 0.896,
        "vel": 0.81
      },
      {
        "beat": 2.995,
        "role": "chord",
        "note": 0,
        "dur": 0.896,
        "vel": 0.45
      },
      {
        "beat": 3.031,
        "role": "chord",
        "note": 0,
        "dur": 0.865,
        "vel": 0.58
      },
      {
        "beat": 3.068,
        "role": "chord",
        "note": 1,
        "dur": 0.833,
        "vel": 0.57
      },
      {
        "beat": 3.104,
        "role": "chord",
        "note": 2,
        "dur": 0.802,
        "vel": 0.57
      },
      {
        "beat": 3.125,
        "role": "chord",
        "note": 3,
        "dur": 0.771,
        "vel": 0.57
      }
    ]
  },
  "swing": {
    "group": "Jazz",
    "label": "Jazz Swing (Walking & Comp)",
    "instruments": {
      "chord": "acoustic_grand_piano",
      "bass": "acoustic_bass",
      "synthChord": "piano"
    },
    "loopBeats": 4,
    "pattern": [
      {
        "beat": 0,
        "role": "bass",
        "note": "root",
        "dur": 0.9,
        "vel": 0.74
      },
      {
        "beat": 1,
        "role": "bass",
        "note": "5th",
        "dur": 0.9,
        "vel": 0.66
      },
      {
        "beat": 2,
        "role": "bass",
        "note": "root",
        "dur": 0.9,
        "vel": 0.7
      },
      {
        "beat": 3,
        "role": "bass",
        "note": "5th",
        "dur": 0.9,
        "vel": 0.66
      },
      {
        "beat": 0,
        "role": "chord",
        "note": "all",
        "dur": 0.6,
        "vel": 0.4
      },
      {
        "beat": 1.66,
        "role": "chord",
        "note": "all",
        "dur": 0.45,
        "vel": 0.34
      },
      {
        "beat": 2.66,
        "role": "chord",
        "note": "all",
        "dur": 0.55,
        "vel": 0.38
      }
    ]
  },
  "mma_swing": {
    "group": "Jazz",
    "label": "MMA: Swing",
    "instruments": {
      "chord": "acoustic_grand_piano",
      "bass": "acoustic_bass",
      "synthChord": "piano"
    },
    "loopBeats": 4,
    "pattern": [
      {
        "beat": 0.0,
        "role": "bass",
        "note": "root",
        "dur": 0.797,
        "vel": 0.76
      },
      {
        "beat": 0.0,
        "role": "chord",
        "note": "all",
        "dur": 0.83,
        "vel": 0.52
      },
      {
        "beat": 0.052,
        "role": "chord",
        "note": 1,
        "dur": 0.844,
        "vel": 0.57
      },
      {
        "beat": 0.078,
        "role": "chord",
        "note": 2,
        "dur": 0.818,
        "vel": 0.58
      },
      {
        "beat": 1.656,
        "role": "bass",
        "note": "root",
        "dur": 0.198,
        "vel": 0.65
      },
      {
        "beat": 2.0,
        "role": "bass",
        "note": "5th",
        "dur": 0.797,
        "vel": 0.75
      },
      {
        "beat": 2.0,
        "role": "chord",
        "note": 3,
        "dur": 0.896,
        "vel": 0.57
      },
      {
        "beat": 2.026,
        "role": "chord",
        "note": 0,
        "dur": 0.87,
        "vel": 0.28
      },
      {
        "beat": 2.052,
        "role": "chord",
        "note": 1,
        "dur": 0.844,
        "vel": 0.56
      },
      {
        "beat": 2.078,
        "role": "chord",
        "note": 2,
        "dur": 0.818,
        "vel": 0.55
      },
      {
        "beat": 3.0,
        "role": "bass",
        "note": "root",
        "dur": 0.797,
        "vel": 0.72
      }
    ]
  },
  "mma_slowjazz": {
    "group": "Jazz",
    "label": "MMA: Slow Jazz",
    "instruments": {
      "chord": "acoustic_grand_piano",
      "bass": "acoustic_bass",
      "synthChord": "piano"
    },
    "loopBeats": 4,
    "pattern": [
      {
        "beat": 0.0,
        "role": "bass",
        "note": "root",
        "dur": 1.797,
        "vel": 0.43
      },
      {
        "beat": 0.0,
        "role": "chord",
        "note": 2,
        "dur": 1.797,
        "vel": 0.55
      },
      {
        "beat": 0.021,
        "role": "chord",
        "note": 0,
        "dur": 1.797,
        "vel": 0.46
      },
      {
        "beat": 0.026,
        "role": "bass",
        "note": "root",
        "dur": 0.896,
        "vel": 0.85
      },
      {
        "beat": 1.0,
        "role": "chord",
        "note": 1,
        "dur": 0.495,
        "vel": 0.57
      },
      {
        "beat": 1.0,
        "role": "chord",
        "note": 2,
        "dur": 0.495,
        "vel": 0.46
      },
      {
        "beat": 1.656,
        "role": "chord",
        "note": 2,
        "dur": 0.12,
        "vel": 0.57
      },
      {
        "beat": 1.656,
        "role": "chord",
        "note": 2,
        "dur": 0.495,
        "vel": 0.46
      },
      {
        "beat": 1.964,
        "role": "bass",
        "note": "5th",
        "dur": 0.896,
        "vel": 0.75
      },
      {
        "beat": 1.984,
        "role": "bass",
        "note": "root",
        "dur": 1.797,
        "vel": 0.39
      },
      {
        "beat": 2.0,
        "role": "chord",
        "note": "all",
        "dur": 1.05,
        "vel": 0.51
      },
      {
        "beat": 3.0,
        "role": "chord",
        "note": 2,
        "dur": 0.12,
        "vel": 0.57
      },
      {
        "beat": 3.0,
        "role": "chord",
        "note": 2,
        "dur": 0.495,
        "vel": 0.46
      }
    ]
  },
  "mma_jazzwaltz": {
    "group": "Jazz",
    "label": "MMA: Jazz Waltz 3/4",
    "instruments": {
      "chord": "acoustic_grand_piano",
      "bass": "acoustic_bass",
      "synthChord": "piano"
    },
    "loopBeats": 3,
    "pattern": [
      {
        "beat": 0.0,
        "role": "bass",
        "note": "root",
        "dur": 0.797,
        "vel": 0.76
      },
      {
        "beat": 0.0,
        "role": "chord",
        "note": "all",
        "dur": 0.5,
        "vel": 0.67
      },
      {
        "beat": 0.5,
        "role": "chord",
        "note": "all",
        "dur": 0.49,
        "vel": 0.42
      },
      {
        "beat": 1.0,
        "role": "chord",
        "note": "all",
        "dur": 0.99,
        "vel": 0.48
      },
      {
        "beat": 2.0,
        "role": "chord",
        "note": "all",
        "dur": 0.96,
        "vel": 0.51
      },
      {
        "beat": 2.052,
        "role": "chord",
        "note": 2,
        "dur": 0.797,
        "vel": 0.57
      },
      {
        "beat": 2.104,
        "role": "chord",
        "note": 3,
        "dur": 0.745,
        "vel": 0.58
      },
      {
        "beat": 2.156,
        "role": "chord",
        "note": 0,
        "dur": 0.693,
        "vel": 0.27
      },
      {
        "beat": 2.5,
        "role": "bass",
        "note": "5th",
        "dur": 0.396,
        "vel": 0.64
      }
    ]
  },
  "mma_blues": {
    "group": "Jazz",
    "label": "MMA: Blues",
    "instruments": {
      "chord": "acoustic_grand_piano",
      "bass": "acoustic_grand_piano",
      "synthChord": "piano"
    },
    "loopBeats": 4,
    "pattern": [
      {
        "beat": 0.0,
        "role": "bass",
        "note": "5th",
        "dur": 0.797,
        "vel": 0.57
      },
      {
        "beat": 0.0,
        "role": "bass",
        "note": "root",
        "dur": 0.99,
        "vel": 0.28
      },
      {
        "beat": 0.0,
        "role": "bass",
        "note": "root",
        "dur": 0.99,
        "vel": 0.57
      },
      {
        "beat": 0.0,
        "role": "chord",
        "note": 1,
        "dur": 0.99,
        "vel": 0.57
      },
      {
        "beat": 0.0,
        "role": "chord",
        "note": 2,
        "dur": 0.99,
        "vel": 0.57
      },
      {
        "beat": 1.0,
        "role": "bass",
        "note": "5th",
        "dur": 0.797,
        "vel": 0.57
      },
      {
        "beat": 2.0,
        "role": "bass",
        "note": "root",
        "dur": 0.797,
        "vel": 0.57
      },
      {
        "beat": 2.0,
        "role": "bass",
        "note": "root",
        "dur": 0.99,
        "vel": 0.28
      },
      {
        "beat": 2.0,
        "role": "bass",
        "note": "root",
        "dur": 0.99,
        "vel": 0.57
      },
      {
        "beat": 2.0,
        "role": "chord",
        "note": 1,
        "dur": 0.99,
        "vel": 0.57
      },
      {
        "beat": 2.0,
        "role": "chord",
        "note": 2,
        "dur": 0.99,
        "vel": 0.57
      },
      {
        "beat": 3.0,
        "role": "bass",
        "note": "5th",
        "dur": 0.797,
        "vel": 0.57
      }
    ]
  },
  "mma_foxtrot": {
    "group": "Jazz",
    "label": "MMA: Foxtrot",
    "instruments": {
      "chord": "acoustic_guitar_nylon",
      "bass": "acoustic_bass",
      "synthChord": "piano"
    },
    "loopBeats": 4,
    "pattern": [
      {
        "beat": 0.0,
        "role": "bass",
        "note": "root",
        "dur": 0.797,
        "vel": 0.69
      },
      {
        "beat": 0.0,
        "role": "chord",
        "note": "all",
        "dur": 0.78,
        "vel": 0.47
      },
      {
        "beat": 1.0,
        "role": "chord",
        "note": "all",
        "dur": 0.78,
        "vel": 0.39
      },
      {
        "beat": 1.75,
        "role": "bass",
        "note": "5th",
        "dur": 0.25,
        "vel": 0.45
      },
      {
        "beat": 2.0,
        "role": "bass",
        "note": "5th",
        "dur": 0.797,
        "vel": 0.57
      },
      {
        "beat": 2.0,
        "role": "chord",
        "note": "all",
        "dur": 0.78,
        "vel": 0.43
      },
      {
        "beat": 2.75,
        "role": "chord",
        "note": "all",
        "dur": 0.7,
        "vel": 0.34
      },
      {
        "beat": 3.0,
        "role": "bass",
        "note": "root",
        "dur": 0.75,
        "vel": 0.57
      },
      {
        "beat": 3.0,
        "role": "chord",
        "note": "all",
        "dur": 0.72,
        "vel": 0.43
      },
      {
        "beat": 3.75,
        "role": "bass",
        "note": "root",
        "dur": 0.396,
        "vel": 0.45
      },
      {
        "beat": 3.75,
        "role": "chord",
        "note": "all",
        "dur": 0.7,
        "vel": 0.34
      }
    ]
  }
};
