import { doc, setDoc, collection, addDoc, getDocs, query, where, serverTimestamp, increment, deleteDoc, writeBatch } from 'firebase/firestore';
import { db } from '../firebase';
import { DEMO_USERS } from './mockData';

const SEED_FLAG_KEY = 'ebtt_data_seeded_v10';

export const seedApplicationData = async (force = false) => {
  if (!force && localStorage.getItem(SEED_FLAG_KEY)) {
    console.log('Data already seeded (v10). Use force=true to re-seed.');
    return;
  }

  console.log('Starting comprehensive data seeding v10 (Expanded Users & Variants)...');

  try {
    const batch = writeBatch(db);

    // 1. Seed User Profiles with rich activity
    for (const user of DEMO_USERS) {
      const userRef = doc(db, 'users', user.uid);
      batch.set(userRef, {
        ...user,
        totalBags: user.totalBags || 15,
        totalWeightLbs: user.totalWeightLbs || 105.2,
        totalMiles: user.totalMiles || 32.8,
        totalHours: user.totalHours || 24.5,
        pointsBalance: user.pointsBalance || 850,
        uniqueTrails: user.uniqueTrails || ['Tilden Regional Park', 'Redwood Regional Park', 'Joaquin Miller Park', 'Mount Diablo'],
        issuesReported: 3,
        cleanupsLogged: 8,
        updatedAt: serverTimestamp(),
      }, { merge: true });
    }

    // 2. Seed Cleanup Logs (reports collection)
    const cleanupSeeds = [
      {
        id: 'seed-cleanup-1',
        uid: 'demo-marcus-ranger',
        userEmail: 'ranger.marcus@eastbaytrailtracker.test',
        userName: 'Ranger Marcus',
        trailName: 'Tilden Regional Park',
        bagCount: 5,
        totalWeightLbs: 45.5,
        milesLogged: 4.2,
        totalHours: 3.5,
        notes: 'Cleared debris near the Brazilian Room and along Wildcat Creek trail.',
        issueType: 'trash',
        status: 'submitted',
        createdAt: new Date('2025-10-01T10:00:00Z'),
      },
      {
        id: 'seed-cleanup-2',
        uid: 'demo-katlyn-volunteer',
        userEmail: 'katlyn.volunteer@eastbaytrailtracker.test',
        userName: 'Volunteer Katlyn',
        trailName: 'Lake Merritt Loop',
        bagCount: 3,
        totalWeightLbs: 12.0,
        milesLogged: 3.1,
        totalHours: 2.0,
        notes: 'Mostly plastic bottles and food wrappers near the Pergola.',
        issueType: 'trash',
        status: 'submitted',
        createdAt: new Date('2025-10-05T09:00:00Z'),
      },
      {
        id: 'seed-cleanup-3',
        uid: 'demo-elena-hiker',
        userEmail: 'elena.hiker@eastbaytrailtracker.test',
        userName: 'Hiker Elena',
        trailName: 'Mount Diablo Summit Trail',
        bagCount: 2,
        totalWeightLbs: 8.5,
        milesLogged: 6.8,
        totalHours: 5.0,
        notes: 'Picked up micro-trash along the summit approach. Windy but productive.',
        issueType: 'trash',
        status: 'submitted',
        createdAt: new Date('2025-10-12T14:00:00Z'),
      }
    ];

    for (const seed of cleanupSeeds) {
      const { id, ...data } = seed;
      const reportRef = doc(db, 'reports', id);
      batch.set(reportRef, { ...data, updatedAt: serverTimestamp() }, { merge: true });
    }

    // 3. Seed Issue Reports (trailReports collection)
    const issueSeeds = [
      {
        id: 'seed-issue-1',
        uid: 'demo-marcus-ranger',
        issueType: 'downed_tree',
        trailName: 'Redwood Regional Park',
        description: 'Large eucalyptus fell across West Ridge Trail, approx 0.5 miles from Skyline Gate.',
        severity: 'high',
        latitude: 37.8202,
        longitude: -122.1794,
        status: 'reported',
        createdAt: new Date('2025-10-15T08:30:00Z'),
      }
    ];

    for (const seed of issueSeeds) {
      const { id, ...data } = seed;
      const trailReportRef = doc(db, 'trailReports', id);
      const userData = DEMO_USERS.find(u => u.uid === seed.uid);
      batch.set(trailReportRef, {
        ...data,
        userEmail: userData.email,
        userName: userData.displayName,
        userPhotoURL: userData.photoURL,
        upvotes: 5,
        updatedAt: serverTimestamp()
      }, { merge: true });
    }

    // 4. Seed Community Board Posts
    const postSeeds = [
      {
        id: 'seed-post-1',
        title: 'Dublin Hills Cleanup Success!',
        message: 'We had a great turnout at Dublin Hills Regional Park yesterday. The staging area is looking much cleaner. Watch out for some mud on the lower loops!',
        trailName: 'Dublin Hills Regional Park',
        trailTags: ['Dublin', 'Cleanup', 'Mud Alert'],
        authorUid: 'demo-katlyn-volunteer',
        authorName: 'Volunteer Katlyn',
        hearts: 15,
        likedBy: ['demo-marcus-ranger'],
        createdAt: new Date('2025-10-20T16:00:00Z'),
      },
      {
        id: 'seed-post-2',
        title: 'Ranger Note: Seasonal Closures',
        message: 'Friendly reminder that certain interior trails in Redwood Regional are closed for nesting season. Please respect the barriers.',
        trailName: 'Redwood Regional Park',
        trailTags: ['Ranger Alert', 'Redwood', 'Conservation'],
        authorUid: 'demo-marcus-ranger',
        authorName: 'Ranger Marcus',
        hearts: 42,
        likedBy: ['demo-katlyn-volunteer', 'demo-elena-hiker'],
        createdAt: new Date('2025-10-21T09:00:00Z'),
      },
      {
        id: 'seed-post-3',
        title: 'Found Keys at Iron Horse Trail',
        message: 'Found a set of Subaru keys near the San Ramon crossing. Handed them to the station on Bollinger Canyon Rd.',
        trailName: 'Iron Horse Regional Trail',
        trailTags: ['Lost & Found', 'San Ramon'],
        authorUid: 'demo-elena-hiker',
        authorName: 'Hiker Elena',
        hearts: 8,
        likedBy: [],
        createdAt: new Date('2025-10-22T17:30:00Z'),
      },
      {
        id: 'seed-post-4',
        title: 'Tri-Valley Meetup next Saturday',
        message: 'Join us for a casual hike and trash sweep at Sycamore Grove. Meet at the Wetmore Road entrance at 9 AM.',
        trailName: 'Sycamore Grove Park',
        trailTags: ['Meetup', 'Livermore', 'Tri-Valley'],
        authorUid: 'demo-katlyn-volunteer',
        authorName: 'Volunteer Katlyn',
        hearts: 22,
        likedBy: ['demo-elena-hiker'],
        createdAt: new Date('2025-10-23T12:00:00Z'),
      },
      {
        id: 'seed-post-5',
        title: 'Heavy Erosion at Pleasanton Ridge',
        message: 'The North Ridge trail has some deep ruts after the storm. Bikes should exercise extreme caution.',
        trailName: 'Pleasanton Ridge Regional Park',
        trailTags: ['Safety', 'Pleasanton', 'MTB'],
        authorUid: 'demo-elena-hiker',
        authorName: 'Hiker Elena',
        hearts: 19,
        likedBy: ['demo-marcus-ranger'],
        createdAt: new Date('2025-10-24T07:15:00Z'),
      },
      {
        id: 'seed-post-6',
        title: 'Volunteer Milestone!',
        message: 'Shoutout to our Tri-Valley team for reaching 500 bags collected this year! Amazing work everyone.',
        trailName: 'East Bay Trails',
        trailTags: ['Milestone', 'Celebration'],
        authorUid: 'demo-marcus-ranger',
        authorName: 'Ranger Marcus',
        hearts: 56,
        likedBy: ['demo-katlyn-volunteer', 'demo-elena-hiker'],
        createdAt: new Date('2025-10-25T15:00:00Z'),
      }
    ];

    for (const seed of postSeeds) {
      const { id, ...data } = seed;
      const postRef = doc(db, 'communityPosts', id);
      batch.set(postRef, { ...data, updatedAt: serverTimestamp() }, { merge: true });
    }

    // 5. Seed Unique Topic-Specific Comments
    const conversations = {
      'seed-post-1': [
        { id: 'c1-p1', author: 'demo-elena-hiker', msg: 'The mud was definitely no joke on the Calaveras Ridge side!', likes: 4 },
        { id: 'r1-c1-p1', parent: 'c1-p1', author: 'demo-katlyn-volunteer', msg: 'Totally! We should bring extra bags for muddy boots next time.' },
        { id: 'c2-p1', author: 'demo-marcus-ranger', msg: 'Thanks for the cleanup, Katlyn. That area had been on our radar.', likes: 2 },
        { id: 'c3-p1', author: 'demo-sam-biker', msg: 'Lower loops are drying out but still greasy. Take it slow!', likes: 3 }
      ],
      'seed-post-2': [
        { id: 'c1-p2', author: 'demo-katlyn-volunteer', msg: 'Are the East Ridge trails still open?', likes: 1 },
        { id: 'r1-c1-p2', parent: 'c1-p2', author: 'demo-marcus-ranger', msg: 'Yes, just the French Trail sections near the stream are restricted.' },
        { id: 'c2-p2', author: 'demo-maya-birder', msg: 'Saw some golden eagles near the restriction zone last week. Worth the closure!', likes: 12 },
        { id: 'r1-c2-p2', parent: 'c2-p2', author: 'demo-tariq-lead', msg: 'Amazing! We need to make sure the signage is clear there.' }
      ],
      'seed-post-3': [
        { id: 'c1-p3', author: 'demo-marcus-ranger', msg: 'Just checked, the owner picked them up! Thanks for being so proactive Elena.', likes: 5 },
        { id: 'c2-p3', author: 'demo-katlyn-volunteer', msg: 'Community wins! Glad they were found.', likes: 2 },
        { id: 'c3-p3', author: 'demo-maya-birder', msg: 'Iron Horse is such a high-traffic area, glad this ended well.', likes: 1 }
      ],
      'seed-post-4': [
        { id: 'c1-p4', author: 'demo-elena-hiker', msg: 'I will be there with extra gloves!', likes: 3 },
        { id: 'c2-p4', author: 'demo-marcus-ranger', msg: 'I might be able to drop off some EBRPD official trash bags for the group.', likes: 6 },
        { id: 'r1-c2-p4', parent: 'c2-p4', author: 'demo-katlyn-volunteer', msg: 'That would be huge! I will DM you the exact meetup spot.' },
        { id: 'c3-p4', author: 'demo-sam-biker', msg: 'Count me in! I can help carry the heavier loads back to the bin.', likes: 4 }
      ],
      'seed-post-5': [
        { id: 'c1-p5', author: 'demo-marcus-ranger', msg: 'We have a crew scheduled to look at those ruts on Tuesday.', likes: 4 },
        { id: 'c2-p5', author: 'demo-katlyn-volunteer', msg: 'Is the trailhead still accessible for hikers?', likes: 1 },
        { id: 'r1-c2-p5', parent: 'c2-p5', author: 'demo-sam-biker', msg: 'Yes, just stick to the edge. It is mostly the center track that is washed out. Very deep for MTB though.', likes: 6 }
      ],
      'seed-post-6': [
        { id: 'c1-p6', author: 'demo-tariq-lead', msg: '500 bags! Incredible progress. Let’s aim for 750 by winter.', likes: 15 },
        { id: 'r1-c1-p6', parent: 'c1-p6', author: 'demo-elena-hiker', msg: 'I’m down for a "Summit Celebration" cleanup hike.' },
        { id: 'nr1-r1-c1-p6', parent: 'r1-c1-p6', author: 'demo-marcus-ranger', msg: 'If you do it at Mt. Diablo, I can arrange a permit waiver!' },
        { id: 'c2-p6', author: 'demo-maya-birder', msg: 'So proud of everyone!', likes: 5 }
      ]
    };

    for (const [postId, comments] of Object.entries(conversations)) {
      const postRef = doc(db, 'communityPosts', postId);
      batch.update(postRef, { commentCount: comments.length });

      const commentsRef = collection(db, 'communityPosts', postId, 'comments');

      // Delete the old generic comment if it exists from previous seeding versions
      const genericId = 'generic-comment-' + postId;
      batch.delete(doc(commentsRef, genericId));

      for (const comment of comments) {
        const user = DEMO_USERS.find(u => u.uid === comment.author);
        const commentData = {
          message: comment.msg,
          authorUid: comment.author,
          authorName: user?.displayName || 'Community Member',
          createdAt: serverTimestamp(),
          likes: comment.likes || 0,
          likedBy: [],
          parentCommentId: comment.parent || ''
        };
        batch.set(doc(commentsRef, comment.id), commentData, { merge: true });
      }
    }

    await batch.commit();
    localStorage.setItem(SEED_FLAG_KEY, 'true');
    console.log('Seeding v8 completed successfully!');
  } catch (error) {
    console.error('Error seeding data:', error);
  }
};
