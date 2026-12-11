/* ============================================================
   AHS GALLERY DATA
   ------------------------------------------------------------
   categories: one or more of the allowed values. A photograph
   that belongs to several categories uses an array, e.g.
   ['flooring', 'carpet', 'commercial'].
   Allowed values (see PROJECT-BRIEF.md):
     glass | office | flooring | carpet | deep | commercial
   Use "unclassified" until a photo has been reviewed.

   The assignments below were supplied by AHS on 11 Dec 2026
   using the project photograph numbers. Overlaps between
   categories are intentional.

   beforeAfter: candidate comparison pairs only.
   A pair may only be published as "Before"/"After" once a human
   has verified that both photos show the same subject from a
   sufficiently similar camera angle. Until then it stays
   verified:false with neutral labels.

   Leather-chair photographs must never be added here.
   ============================================================ */
window.AHS_GALLERY = {
  projects: [
    { slug: 'project-01', category: ['deep'], caption: 'Project photograph 01' },
    { slug: 'project-02', category: ['deep'], caption: 'Project photograph 02' },
    { slug: 'project-03', category: ['deep'], caption: 'Project photograph 03' },
    { slug: 'project-04', category: ['deep'], caption: 'Project photograph 04' },
    { slug: 'project-05', category: ['office', 'commercial'], caption: 'Project photograph 05' },
    { slug: 'project-06', category: ['flooring', 'carpet', 'commercial'], caption: 'Project photograph 06' },
    { slug: 'project-07', category: ['office', 'commercial'], caption: 'Project photograph 07' },
    { slug: 'project-08', category: ['office', 'commercial'], caption: 'Project photograph 08' },
    { slug: 'project-09', category: ['glass', 'office'], caption: 'Project photograph 09' },
    { slug: 'project-10', category: ['commercial'], caption: 'Project photograph 10' },
    { slug: 'project-11', category: ['commercial'], caption: 'Project photograph 11' },
    { slug: 'project-12', category: 'unclassified', caption: 'Project photograph 12' },
    { slug: 'project-13', category: 'unclassified', caption: 'Project photograph 13' },
    { slug: 'project-14', category: 'unclassified', caption: 'Project photograph 14' },
    { slug: 'project-15', category: 'unclassified', caption: 'Project photograph 15' },
    { slug: 'project-16', category: ['commercial'], caption: 'Project photograph 16' },
    { slug: 'project-17', category: ['flooring', 'carpet'], caption: 'Project photograph 17' },
    { slug: 'project-18', category: 'unclassified', caption: 'Project photograph 18' },
    { slug: 'project-19', category: ['flooring', 'commercial'], caption: 'Project photograph 19' },
    { slug: 'project-20', category: ['flooring'], caption: 'Project photograph 20' },
    { slug: 'project-21', category: ['flooring', 'commercial'], caption: 'Project photograph 21' },
    { slug: 'project-22', category: 'unclassified', caption: 'Project photograph 22' },
    { slug: 'project-23', category: 'unclassified', caption: 'Project photograph 23' },
    { slug: 'project-24', category: 'unclassified', caption: 'Project photograph 24' },
    { slug: 'project-25', category: ['glass'], caption: 'Project photograph 25' },
    { slug: 'project-26', category: ['flooring', 'carpet'], caption: 'Project photograph 26' }
  ],
  beforeAfter: [
    {
      id: 'pair-1',
      imageA: 'project-03',
      imageB: 'project-01',
      labelA: 'Photo 1',
      labelB: 'Photo 2',
      verified: false,
      description: 'Candidate comparison from the supplied set – pending visual verification.'
    },
    {
      id: 'pair-2',
      imageA: 'project-03',
      imageB: 'project-02',
      labelA: 'Photo 1',
      labelB: 'Photo 2',
      verified: false,
      description: 'Candidate comparison from the supplied set – pending visual verification.'
    },
    {
      id: 'pair-3',
      imageA: 'project-22',
      imageB: 'project-23',
      labelA: 'Photo 1',
      labelB: 'Photo 2',
      verified: false,
      description: 'Candidate comparison from the supplied set – pending visual verification.'
    }
  ]
};
