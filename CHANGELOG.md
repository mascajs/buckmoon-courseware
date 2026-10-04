# Changelog / 변경 이력

## v1.1 — 2026-10-04

기준: 직전 main 커밋 `76f0255`. 이전 배포에는 버전 태그가 없었으며, 존재하지 않는 v1.0 릴리스를 소급해 만들지 않습니다.

### 한국어

이번 버전은 **참고 디자인이 없을 때의 구성 제안과 PPT·HTML 공통 디자인 판단, PPT 제작 구조**를 보강합니다.

| 영역 | 변경 내용 |
|---|---|
| 디자인 자료가 없는 경우 | 사용자에게 샘플 준비를 필수로 요구하지 않고, 확정된 수업 조건과 내용의 관계를 보고 방향·배치안을 먼저 제안합니다. 방향 확인 절차는 유지합니다. |
| 공통 배치 선택 | 비교, 순서·분기, 부분과 전체, 계층·연결, 근거, 풀이, 활동 등의 기준을 공통 문서로 정리했습니다. PPT와 HTML이 같은 판단 기준을 사용하되 좌표·인터랙션을 똑같이 강제하지 않습니다. |
| PPT 제작 | `references/pptx-layout-production.md`를 추가했습니다. 테마·마스터·레이아웃·자리표시자·개별 슬라이드·노트의 역할과 편집성, 한국어 글자 맞춤, 단계별 공개, 검수 기준을 다룹니다. |
| HTML 제작 | 공통 CSS 규칙과 장면별 구성의 역할을 명시했습니다. 모션 전에 읽기 쉬운 화면을 설계하고, 라이브 편집이 요청된 경우 수정한 문장도 확인하도록 했습니다. |
| 목차와 교사 자료 | 목차에 내용의 관계·선택한 구성·중심 요소·읽는 순서·영역 요구를 남깁니다. 모호했던 `teacher master` 표현을 실제 발표자 노트·별도 교사용 자료로 정리했습니다. 학생용 정답·설명은 승인된 공개 단계에 유지합니다. |
| 디자인 검수 | 색·장식·모션 변경과 실제 배치 변경을 구분합니다. 긴 제목, 한국어 줄바꿈, 이미지·데이터 교체 및 약속한 마스터 기능을 확인합니다. 고정 70/30 비율이나 레이아웃 개수 할당은 강제하지 않습니다. |
| 참고 자료 | Nuts & Bolts, Microsoft, Duarte Diagrammer, assertion–evidence 가이드를 판단 기준으로 반영했습니다. `siril9/presentation-skill`, MiniMax의 PPT 제작 스킬 활용 범위와 제외 사항도 기록했습니다. |
| 정리 | 공통 배치 표를 중심으로 PPT 쪽 중복을 줄이고, README 한국어·영어 설명과 진입점·관련 문서의 연결을 갱신했습니다. |

관련 문서:

- [공통 디자인·레이아웃 기준](references/visual-layout-motion-library.md)
- [PPT 제작 구조와 검수](references/pptx-layout-production.md)
- [HTML 제작과 검수](references/html-student-deck-qa.md)
- [외부 PPT 스킬 선정 근거](references/pptx-skill-sources.md)

#### 적용 범위와 한계

- 이 릴리스는 스킬의 지침과 참고 문서 개선입니다. 새 변환 엔진, 자동 업데이트 기능, 범용 템플릿 생성 프로그램을 제공하지 않습니다.
- 실제 마스터·자리표시자·애니메이션 지원은 제작 환경에 따라 확인합니다. 안내 문서를 추가한 것만으로 해당 기능이 구현됐다고 주장하지 않습니다.
- 디자인을 단순하게 만드는 것을 목표로 하지 않습니다. 수업 내용과 대상에 맞는 구성, 프로젝트 안의 통일성, 프로젝트 간 적절한 차이를 목표로 합니다.
- 외부 스킬 전체 코드·템플릿·브랜드 자산은 포함하지 않습니다. 라이선스 제한이 확인된 자료는 도입 대상에서 제외했습니다.
- 개인 경험, 수업 원본, 샘플 교안, 다운로드한 스킬, 렌더링·검수 중간 파일은 배포에 포함하지 않습니다. 기존 개인 경험 저장소는 별도로 유지합니다.
- 문서 형식·링크·지침 충돌을 점검했습니다. 모든 과목·제작 환경의 결과물이나 실제 수업 효과를 검증한 릴리스는 아닙니다.

### English

Baseline: untagged main commit `76f0255`. This release does not retroactively invent a v1.0 release.

- **No-reference design:** proposes directions and compositions from confirmed lesson conditions; a user-prepared sample is optional. Meaningful approval gates remain.
- **Shared composition decisions:** routes both formats by comparisons, sequence/branching, part–whole, hierarchy/connections, evidence, worked examples, and activities. Shared teaching logic does not impose identical geometry or interaction.
- **Dedicated PPT contract:** adds theme/master/layout/placeholder responsibilities, editable evidence, Korean text fit, actual notes, disclosure states, and capability-aware verification.
- **HTML implementation:** separates shared style rules from scene patterns, plans readable states before motion, and tests edited text when live editing is requested.
- **Production outline and teacher separation:** records composition reasoning and reading routes; replaces ambiguous teacher-master wording with actual notes or separate teacher deliverables. Approved student answers remain in their intended disclosure states.
- **Stronger QA:** checks structural variety and realistic content replacement without fixed layout quotas or evidence-area ratios.
- **Sources and maintenance:** synthesizes traditional presentation guides and selected MIT PPT skill principles; records exclusions/licensing boundaries and reduces duplicated layout guidance.

This is an instruction/reference release, not a new exporter, automatic updater, or universal template generator. Native inheritance and animation must be verified in the chosen environment. Third-party runtimes/assets and private lesson/experience/build files are not bundled. Documentation checks do not establish every-subject, application, or classroom validation.
